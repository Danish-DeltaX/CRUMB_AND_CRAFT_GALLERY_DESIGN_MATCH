# Lightweight local web server for Crumb & Craft
$ports = @(8080, 8081, 8082, 3000, 5000, 8888)
$listener = New-Object System.Net.HttpListener
$prefix = $null
$started = $false

foreach ($p in $ports) {
    try {
        $listener.Prefixes.Clear()
        $testPrefix = "http://localhost:$p/"
        $listener.Prefixes.Add($testPrefix)
        $listener.Start()
        $prefix = $testPrefix
        $started = $true
        break
    } catch {
        # Port busy or registered, continue to next
    }
}

if (-not $started) {
    Write-Error "Could not bind to any tested local port."
    exit 1
}

try {
    $listener.Start()
    Write-Host "=============================================" -ForegroundColor Cyan
    Write-Host " Crumb & Craft Live Server running!          " -ForegroundColor Green
    Write-Host " URL: $prefix                                " -ForegroundColor Yellow
    Write-Host " Press Ctrl+C in this window to stop server. " -ForegroundColor Gray
    Write-Host "=============================================" -ForegroundColor Cyan

    Start-Process $prefix

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
        $decodedPath = [System.Uri]::UnescapeDataString($request.Url.LocalPath.TrimStart('/'))
        if ([string]::IsNullOrEmpty($decodedPath)) { $decodedPath = "index.html" }
        $filePath = Join-Path $root $decodedPath

        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = switch ($ext) {
                ".html" { "text/html; charset=utf-8" }
                ".css"  { "text/css; charset=utf-8" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".json" { "application/json; charset=utf-8" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".svg"  { "image/svg+xml" }
                ".webp" { "image/webp" }
                ".ico"  { "image/x-icon" }
                default { "application/octet-stream" }
            }
            $response.ContentType = $contentType
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $response.ContentLength64 = $buffer.Length
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        }
        $response.OutputStream.Close()
    }
} catch {
    Write-Error $_.Exception.Message
} finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
}

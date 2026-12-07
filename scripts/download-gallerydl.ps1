$ErrorActionPreference = "Stop"

$version = "2026.12.07"
$expectedSha256 = "51d940617a67eab75c4b4401d786a9e423652f80759d33f38926c9f168e7079a"
$url = "https://github.com/gdl-org/builds/releases/download/$version/gallery-dl_windows.exe"

$binDir = Join-Path $PSScriptRoot "..\src-tauri\binaries"
New-Item -ItemType Directory -Force -Path $binDir | Out-Null

$tmp = Join-Path $env:TEMP "gallery-dl-$version.exe"
$dest = Join-Path $binDir "gallery-dl-x86_64-pc-windows-msvc.exe"

Write-Host "Baixando gallery-dl $version..."
Invoke-WebRequest -Uri $url -OutFile $tmp -UseBasicParsing

$actualSha256 = (Get-FileHash -Path $tmp -Algorithm SHA256).Hash.ToLowerInvariant()
if ($actualSha256 -ne $expectedSha256) {
  Remove-Item $tmp -Force -ErrorAction SilentlyContinue
  throw "Falha na verificacao SHA-256 do gallery-dl. Esperado: $expectedSha256, obtido: $actualSha256"
}
Write-Host "SHA-256 verificado: $actualSha256"

Move-Item -Path $tmp -Destination $dest -Force
Write-Host "Sidecar gallery-dl $version copiado para src-tauri/binaries/"
Get-Item $dest | Format-Table Name, Length

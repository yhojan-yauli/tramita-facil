$ErrorActionPreference = 'Stop'

$movil = Join-Path $PSScriptRoot '..\mobile'
$backup = Join-Path $env:TEMP 'hdtic_mobile_source'

Push-Location $movil
try {
    if (-not (Get-Command flutter -ErrorAction SilentlyContinue)) {
        throw 'Flutter no está instalado o no está en el PATH.'
    }

    if (Test-Path $backup) { Remove-Item $backup -Recurse -Force }
    New-Item -ItemType Directory -Path $backup | Out-Null
    Copy-Item '.\pubspec.yaml' $backup
    Copy-Item '.\lib' $backup -Recurse -Force
    if (Test-Path '.\test') { Copy-Item '.\test' $backup -Recurse -Force }

    flutter create --project-name hdtic --platforms android .

    Copy-Item (Join-Path $backup 'pubspec.yaml') '.\pubspec.yaml' -Force
    Copy-Item (Join-Path $backup 'lib') '.\lib' -Recurse -Force
    if (Test-Path (Join-Path $backup 'test')) {
        Copy-Item (Join-Path $backup 'test') '.\test' -Recurse -Force
    }

    flutter pub get
    Write-Host 'Proyecto Flutter listo. Ejecuta: flutter run'
}
finally {
    Pop-Location
}

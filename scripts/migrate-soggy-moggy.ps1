# migrate-soggy-moggy.ps1
# Whitelist-Migration des Soggy Moggy Spiels in den Portfolio-Ordner.
# Quelldateien (.pxo/.psd/.ai) und interne Doku werden NICHT mitkopiert.
# ASCII-only fuer maximale PowerShell-Kompatibilitaet.

$ErrorActionPreference = 'Stop'

$src = 'C:\Users\Teilnehmer\Desktop\Schule\PRG\Abschlussprojekt_SRH_26'
$dst = 'C:\xampp\htdocs\webspace\portfolio\games\soggy-moggy'

Write-Host ''
Write-Host '=== Soggy Moggy -> Portfolio Migration ===' -ForegroundColor Cyan
Write-Host "Quelle: $src"
Write-Host "Ziel:   $dst"
Write-Host ''

# Vorbedingung pruefen
if (-not (Test-Path $src)) {
    Write-Host "FEHLER: Quellordner existiert nicht: $src" -ForegroundColor Red
    exit 1
}

# Zielordner anlegen (mit Eltern 'games')
if (-not (Test-Path $dst)) {
    New-Item -ItemType Directory -Path $dst -Force | Out-Null
    Write-Host 'Zielordner angelegt.' -ForegroundColor Green
} else {
    Write-Host 'Zielordner existiert bereits. Robocopy ueberschreibt vorhandene Dateien.' -ForegroundColor Yellow
}

function Invoke-Robocopy {
    param([string]$From, [string]$To, [string[]]$ExtraArgs)
    $allArgs = @($From, $To) + $ExtraArgs + @('/NJH','/NJS','/NFL','/NDL','/NP')
    & robocopy @allArgs | Out-Null
    $code = $LASTEXITCODE
    if ($code -ge 8) {
        Write-Host "ROBOCOPY-FEHLER (Exitcode $code) bei: $From -> $To" -ForegroundColor Red
        exit $code
    }
    return $code
}

# 1) index.html (einzelne Datei)
Write-Host '[1/4] index.html ...' -NoNewline
Invoke-Robocopy -From $src -To $dst -ExtraArgs @('index.html') | Out-Null
Write-Host ' ok' -ForegroundColor Green

# 2) src/ rekursiv
Write-Host '[2/4] src/ ...' -NoNewline
Invoke-Robocopy -From "$src\src" -To "$dst\src" -ExtraArgs @('/E') | Out-Null
Write-Host ' ok' -ForegroundColor Green

# 3) Visuals/ rekursiv, OHNE _archive, _dev, *.pxo, *.psd, *.ai
Write-Host '[3/4] Visuals/ (ohne _archive, _dev, *.pxo, *.psd, *.ai) ...' -NoNewline
Invoke-Robocopy -From "$src\Visuals" -To "$dst\Visuals" -ExtraArgs @(
    '/E','/XD','_archive','_dev','/XF','*.pxo','*.psd','*.ai'
) | Out-Null
Write-Host ' ok' -ForegroundColor Green

# 4) audio/ rekursiv
Write-Host '[4/4] audio/ ...' -NoNewline
Invoke-Robocopy -From "$src\audio" -To "$dst\audio" -ExtraArgs @('/E') | Out-Null
Write-Host ' ok' -ForegroundColor Green

Write-Host ''
Write-Host '=== VERIFIKATION ===' -ForegroundColor Cyan

# Groesse + Dateizahl
$totalBytes = (Get-ChildItem -Path $dst -Recurse -File | Measure-Object -Property Length -Sum).Sum
$totalMB = [Math]::Round($totalBytes / 1MB, 2)
$fileCount = (Get-ChildItem -Path $dst -Recurse -File).Count
Write-Host ("Groesse:        {0} MB" -f $totalMB)
Write-Host ("Dateianzahl:    {0}" -f $fileCount)

# Top-Level Eintraege
$topLevel = Get-ChildItem -Path $dst | Select-Object -ExpandProperty Name
Write-Host ("Top-Level:      {0}" -f ($topLevel -join ', '))

# Kritische Dateien
$indexExists = Test-Path "$dst\index.html"
$mainExists  = Test-Path "$dst\src\main.js"
Write-Host ("index.html:     {0}" -f $(if ($indexExists) {'JA'} else {'FEHLT'}))
Write-Host ("src/main.js:    {0}" -f $(if ($mainExists)  {'JA'} else {'FEHLT'}))

# Verbotene Dateien (Quellformate)
$forbiddenFiles = Get-ChildItem -Path $dst -Recurse -File -Include *.pxo,*.psd,*.ai
Write-Host ("Quelldateien (sollten 0 sein): {0}" -f $forbiddenFiles.Count)

# Verbotene Ordner
$forbiddenDirs = Get-ChildItem -Path $dst -Recurse -Directory | Where-Object { $_.Name -in '_archive','_dev' }
Write-Host ("Sperr-Ordner (sollten 0 sein): {0}" -f $forbiddenDirs.Count)

Write-Host ''
if ($indexExists -and $mainExists -and $forbiddenFiles.Count -eq 0 -and $forbiddenDirs.Count -eq 0) {
    Write-Host 'MIGRATION OK.' -ForegroundColor Green
    exit 0
} else {
    Write-Host 'MIGRATION UNVOLLSTAENDIG. Bitte Werte oben pruefen.' -ForegroundColor Red
    exit 2
}

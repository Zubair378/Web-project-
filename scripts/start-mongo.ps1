$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)

$mongoCommand = Get-Command mongod -ErrorAction SilentlyContinue
$mongoBinary = if ($mongoCommand) { $mongoCommand.Source } else {
    Get-ChildItem 'C:/Program Files/MongoDB/Server/*/bin/mongod.exe' -ErrorAction SilentlyContinue |
        Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
}
if (-not $mongoBinary) { throw 'Install MongoDB Community Server, or use Docker Compose / MongoDB Atlas as documented in README.md.' }

$listener = Get-NetTCPConnection -LocalPort 27017 -State Listen -ErrorAction SilentlyContinue
if (-not $listener) {
    New-Item -ItemType Directory -Path '.local/mongodb' -Force | Out-Null
    $mongoRoot = (Resolve-Path '.local/mongodb').Path
    $mongoProcess = Start-Process -FilePath $mongoBinary -ArgumentList @(
        '--dbpath', ('"' + $mongoRoot + '"'), '--logpath', ('"' + "$mongoRoot/mongod.log" + '"'),
        '--replSet', 'rs0', '--bind_ip', '127.0.0.1', '--port', '27017'
    ) -WindowStyle Hidden -PassThru
    $mongoProcess.Id | Set-Content '.local/mongodb/process.pid'
    Start-Sleep -Seconds 2
}

node scripts/init-mongo.mjs
if ($LASTEXITCODE -ne 0) { throw 'Could not initialise the local replica set. Check .local/mongodb/mongod.log. An existing standalone service needs replica-set configuration before Prisma can use transactions.' }

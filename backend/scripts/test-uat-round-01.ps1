param([switch]$KeepRunning)
$ErrorActionPreference='Stop'
$taskRoot=Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$taskContainer='tagback-uat-round-01-'+[guid]::NewGuid().ToString('N')
$taskOutput=Join-Path $taskRoot 'frontend/test-results/uat-round-01'
New-Item -ItemType Directory -Path $taskOutput -Force | Out-Null
$taskProcess=$null
$taskCreated=$false
foreach($port in @(55447,18087,5187)) { if(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {throw "Test port $port is occupied"} }
try {
 & docker run --detach --rm --name $taskContainer -p '127.0.0.1:55447:5432' -e POSTGRES_HOST_AUTH_METHOD=trust -e POSTGRES_DB=tagback_uat_round_01_test postgres:17-bookworm
 if($LASTEXITCODE -ne 0){throw 'Test DB startup failed'}
 $taskCreated=$true
 for($i=0;$i -lt 40;$i++){& docker exec $taskContainer pg_isready -h 127.0.0.1 -U postgres 2>$null | Out-Null;if($LASTEXITCODE -eq 0){break};Start-Sleep -Milliseconds 500}
 Push-Location (Join-Path $taskRoot 'backend')
 try{& ./gradlew.bat bootJar --offline;if($LASTEXITCODE -ne 0){throw 'Build failed'}}finally{Pop-Location}
 $env:SPRING_DATASOURCE_URL='jdbc:postgresql://127.0.0.1:55447/tagback_uat_round_01_test'
 $env:SPRING_DATASOURCE_USERNAME='postgres';$env:SPRING_DATASOURCE_PASSWORD='';$env:TAGBACK_DB_PASSWORD=''
 $env:TAGBACK_AUTH_ALLOWED_ORIGINS='https://localhost:5187';$env:SERVER_PORT='18087'
 $env:TAGBACK_AUTH_HASH_KEY='isolated-uat-round-01-hash-key-32-bytes'
 $taskSalt=[byte[]]::new(16);[Security.Cryptography.RandomNumberGenerator]::Fill($taskSalt)
 $taskHash=[Security.Cryptography.Rfc2898DeriveBytes]::Pbkdf2('Stabilization-only-2026!',$taskSalt,600000,[Security.Cryptography.HashAlgorithmName]::SHA256,32)
 $env:TAGBACK_ADMIN_PASSWORD_HASH='pbkdf2-sha256$600000$'+[Convert]::ToBase64String($taskSalt)+'$'+[Convert]::ToBase64String($taskHash)
 $taskProcess=Start-Process -FilePath (Get-Command java).Source -ArgumentList @('-jar',(Join-Path $taskRoot 'backend/build/libs/tagback-0.0.1-SNAPSHOT.jar')) -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $taskOutput 'live-backend.log') -RedirectStandardError (Join-Path $taskOutput 'live-backend-error.log')
 $taskReady=$false
 for($i=0;$i -lt 80;$i++){try{$null=Invoke-WebRequest 'http://127.0.0.1:18087/api/v1/kiosk/health' -TimeoutSec 2;$taskReady=$true;break}catch{Start-Sleep -Milliseconds 500}}
 if(!$taskReady){throw 'Backend startup failed'}
 $env:TAGBACK_HTTPS_KEY=Join-Path $taskOutput 'localhost-key.pem';$env:TAGBACK_HTTPS_CERT=Join-Path $taskOutput 'localhost-cert.pem'
 & 'C:/Program Files/Git/usr/bin/openssl.exe' req -x509 -newkey rsa:2048 -nodes -keyout $env:TAGBACK_HTTPS_KEY -out $env:TAGBACK_HTTPS_CERT -days 1 -subj '/CN=localhost' -addext 'subjectAltName=DNS:localhost,IP:127.0.0.1' 2>$null
 if($LASTEXITCODE -ne 0){throw 'Local certificate failed'}
 $env:TAGBACK_TEST_CONTAINER=$taskContainer
 Push-Location (Join-Path $taskRoot 'frontend')
 try{& pnpm exec playwright test -c playwright.uat-round-01-live.config.ts;if($LASTEXITCODE -ne 0){throw 'Live verification failed'}
 if($KeepRunning){
  Write-Host 'Test API remains at http://127.0.0.1:18087. In another terminal set TAGBACK_API_TARGET=http://127.0.0.1:18087, TAGBACK_HTTPS_KEY/CERT to frontend/test-results/uat-round-01/localhost-*.pem and run frontend pnpm dev --port 5187.'
  Read-Host 'Press Enter to stop this isolated API and remove its test DB' | Out-Null
 }}finally{Pop-Location}
}finally{
 if($taskProcess){Stop-Process -Id $taskProcess.Id -ErrorAction SilentlyContinue}
 if($taskCreated){& docker stop $taskContainer | Out-Null}
 Write-Host 'Only the dedicated test process/container were stopped.'
}

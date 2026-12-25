# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: PowerShell, cmdlet.

## powershell-cmdlet

318 candidates; 317 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Get-ChildItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Get-Process ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Write-Host ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Where-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Get-Help ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Select-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Invoke-WebRequest ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Get-Content ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Set-Location ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ForEach-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Get-Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Remove-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Copy-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| New-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Get-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Start-Process ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Stop-Process ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Test-Path ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Get-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sort-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Write-Output ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Set-ExecutionPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Import-Module ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Invoke-Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Get-Date ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Read-Host ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Start-Sleep ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Out-File ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Format-Table ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Test-Connection ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Move-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rename-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Get-Member ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Invoke-Expression ⚠ no evidence | 0 | 0 | 1 | 0.00 | npe | judge | npe | — |
| Select-String ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Set-Content ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Add-Content ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ConvertTo-Json ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ConvertFrom-Json ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Export-Csv ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Import-Csv ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Enter-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Measure-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Group-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-EventLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-WmiObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Restart-Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Stop-Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Start-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Stop-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Restart-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Location ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Push-Location ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pop-Location ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Remove-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Clear-Content ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Join-Path ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Split-Path ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Resolve-Path ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-PSDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-PSDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Clipboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-Clipboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-HotFix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-ComputerInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-TimeZone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rename-Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Add-Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Invoke-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wait-Process ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Add-Member ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Add-Type ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Compare-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConvertTo-Csv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConvertFrom-Csv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConvertTo-Html ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConvertTo-Xml ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Export-Clixml ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Import-Clixml ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Format-List ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Format-Wide ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-FileHash ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Host ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Random ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Unique ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Variable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-Variable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-Variable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Remove-Variable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Clear-Variable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Measure-Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-Guid ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-TimeSpan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Out-GridView ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Out-String ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Out-Null ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Out-Host ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Out-Default ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Send-MailMessage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tee-Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Unblock-File ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Write-Debug ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Write-Error ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Write-Information ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Write-Progress ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Write-Verbose ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Write-Warning ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-Date ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Start-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Receive-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Remove-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Stop-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wait-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Module ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Remove-Module ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Remove-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Exit-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Enable-PSRemoting ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Disable-PSRemoting ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-History ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Invoke-History ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Clear-History ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Update-Help ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Save-Help ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Verb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-StrictMode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-ExecutionPolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Credential ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConvertTo-SecureString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ConvertFrom-SecureString ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Acl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Set-Acl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-LocalUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| New-LocalUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-LocalGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Add-LocalGroupMember ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Test-Json ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Uptime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Clear-RecycleBin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Get-Error ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Join-String ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Test-WSMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clear-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clear-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Copy-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Move-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rename-ItemProperty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-ItemPropertyValue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-Item ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Convert-Path ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-PSProvider ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-PSDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Suspend-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Resume-Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-TimeZone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Debug-Process ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Add-History ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clear-EventLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-EventLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-EventLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Write-EventLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Limit-EventLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Show-EventLog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Checkpoint-Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Restore-Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enable-ComputerRestore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disable-ComputerRestore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-ComputerRestorePoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Test-ComputerSecureChannel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Invoke-WmiMethod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-WmiObject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-WmiInstance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Register-WmiEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Add-PSSnapin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-PSSnapin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-PSSnapin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Connect-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disconnect-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Receive-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Import-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Export-PSSession ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Debug-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Suspend-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Resume-Job ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enter-PSHostProcess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exit-PSHostProcess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Export-ModuleMember ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-Module ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-ModuleManifest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Test-ModuleManifest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Register-ArgumentCompleter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-PSDebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-PSSessionOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Register-PSSessionConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unregister-PSSessionConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-PSSessionConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-PSSessionConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enable-PSSessionConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disable-PSSessionConfiguration ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConvertFrom-StringData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConvertFrom-SddlString ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConvertFrom-String ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConvertFrom-Markdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Convert-String | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Export-Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Import-Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-Alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Export-FormatData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-FormatData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Update-FormatData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Format-Custom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Format-Hex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-Culture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-UICulture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-Event ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-Event ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-Event ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wait-Event ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-EventSubscriber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Register-EngineEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Register-ObjectEvent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unregister-Event ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-PSBreakpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-PSBreakpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-PSBreakpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enable-PSBreakpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disable-PSBreakpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-PSCallStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-Runspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Debug-Runspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wait-Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Import-LocalizedData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Import-PowerShellDataFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-TemporaryFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Out-Printer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Select-Xml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Show-Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trace-Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-TraceSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-TraceSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-TypeData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Update-TypeData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-TypeData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-AuthenticodeSignature ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-AuthenticodeSignature ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-PfxCertificate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-CmsMessage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Protect-CmsMessage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unprotect-CmsMessage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-FileCatalog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Test-FileCatalog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enable-LocalUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disable-LocalUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-LocalUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rename-LocalUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-LocalUser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-LocalGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-LocalGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rename-LocalGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-LocalGroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-LocalGroupMember ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-LocalGroupMember ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Connect-WSMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disconnect-WSMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-WSManInstance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-WSManInstance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-WSManInstance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove-WSManInstance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Invoke-WSManAction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enable-WSManCredSSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Disable-WSManCredSSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-WSManCredSSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New-WSManSessionOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Set-WSManQuickConfig ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Get-Transaction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Start-Transaction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Complete-Transaction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Undo-Transaction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Use-Transaction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-ControlPanelItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Show-ControlPanelItem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New-WebServiceProxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reset-ComputerMachinePassword ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Update-List ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enable-RunspaceDebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disable-RunspaceDebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-RunspaceDebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Export-Console ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-PSHostProcessInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-PSSessionCapability ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New-PSRoleCapabilityFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New-PSSessionConfigurationFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New-PSTransportOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Test-PSSessionConfigurationFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disable-ExperimentalFeature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enable-ExperimentalFeature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-ExperimentalFeature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-PSSubsystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Switch-Process ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-MarkdownOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Set-MarkdownOption ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Show-Markdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get-SecureRandom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Invoke-RestMethod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:59 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/powershell-cmdlet.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Convert-String; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/powershell-cmdlet.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 319, pass B kept 319 of 557 harvested lines |
| obvious coverage | PASS | 37/37 obvious answers accepted |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 75/89 (84%); 0 Inbox-only, 14 added to the Inbox; misses: Get-CimInstance, Get-WinEvent, Get-NetAdapter, Resolve-DnsName, Remove-AppxPackage, Get-Disk, Get-Volume, Get-MpComputerStatus, Get-NetIPAddress, Get-StoragePool, Get-NetEventSession, Get-DeliveryOptimizationStatus ... (design/recall/powershell-cmdlet-probe.md) |
| link coverage | WARN | 0/320 answers have an article (0 found now) (0%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 320 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 38 | 38 |
| Memory leak | 112 | 112 |
| Race condition | 135 | 135 |
| Heisenbug | 29 | 29 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 14.

Source gaps (report only, adopting a source is the owner's call): 14 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/powershell-cmdlet.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Convert-String**: oddity: It transforms text by learning from an example you give it, using Microsoft Research's PROSE/Flash Fill-style program synthesis inside a shell cmdlet.
- **Works on my machine: none**: The proposed picks are all popular, well-known cmdlets that people type sincerely (Invoke-Expression and Get-WmiObject are common in scripts, and Out-Null is routine); none is a nameable in-joke or shibboleth that signals cleverness.

Contenders:

- Bit Flip: ConvertFrom-String: oddity: Its template mode parses unstructured text into objects by learning from marked-up examples, using Microsoft Research's FlashExtract technology.
- Bit Flip: Start-Transaction: oddity: PowerShell shipped a full transaction system (Start-, Complete-, Undo- and Use-Transaction), but in-box only the Registry provider ever supported it, and the feature was dropped from PowerShell 7.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## powershell-cmdlet
_Name a PowerShell cmdlet_

Works on my machine:
- [ ] Get-WmiObject
- [ ] Out-Null
- [ ] Invoke-Expression
- [ ] Get-Random
- [ ] other: 

Bit Flip:
- [ ] Switch-Process
- [ ] Reset-ComputerMachinePassword
- [ ] Get-ControlPanelItem
- [ ] Wait-Debugger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 3 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 3 |
| merge | done | 29 |
| aliases | done | 62 |
| recall | done | 88 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): Get-CimInstance, Get-WinEvent, Get-NetAdapter, Resolve-DnsName, Remove-AppxPackage, Get-Disk, Get-Volume, Get-MpComputerStatus, Get-NetIPAddress, Get-StoragePool, Get-NetEventSession, Get-DeliveryOptimizationStatus, Get-BitLockerVolume, Get-PnpDevice.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/powershell-cmdlet.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:21 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (83): Add-AppxPackage, Add-Printer, Add-PrinterDriver, Add-VpnConnection, Add-WindowsCapability, Clear-Disk, Clear-DnsClientCache, Compress-Archive, Confirm-SecureBootUEFI, Disable-PnpDevice, Disable-WindowsErrorReporting, Disable-WindowsOptionalFeature, Enable-BitLocker, Enable-WindowsOptionalFeature, Expand-Archive, Export-Counter, Export-StartLayout, Find-Package, Format-Volume, Get-AppLockerPolicy, Get-AppxPackageManifest, Get-AppxProvisionedPackage, Get-BitsTransfer, Get-Counter, Get-DnsClientServerAddress, Get-MpThreatDetection, Get-NetFirewallRule, Get-NetRoute, Get-NetTCPConnection, Get-PSReadLineKeyHandler, Get-PSReadLineOption, Get-Package, Get-PackageProvider, Get-Partition, Get-PhysicalDisk, Get-PrintJob, Get-Printer, Get-ScheduledJob, Get-ScheduledTask, Get-SmbShare, Get-Tpm, Get-WinSystemLocale, Get-WinUserLanguageList, Get-WindowsCapability, Get-WindowsOptionalFeature, Get-WindowsUpdateLog, Import-Counter, Initialize-Disk, Install-Module, Install-Package, Invoke-CimMethod, Mount-DiskImage, Mount-WindowsImage, New-JobTrigger, New-NetFirewallRule, New-NetIPAddress, New-Partition, New-ScheduledTaskAction, New-ScheduledTaskTrigger, New-SelfSignedCertificate, New-WinEvent, Optimize-Volume, Register-PackageSource, Register-ScheduledJob, Register-ScheduledTask, Remove-Printer, Repair-Volume, Repair-WindowsImage, Resize-Partition, Set-MpPreference, Set-PSReadLineKeyHandler, Set-PSReadLineOption, Set-WinHomeLocation, Set-WinSystemLocale, Set-WinUserLanguageList, Start-BitsTransfer, Start-MpScan, Start-ScheduledTask, Start-ThreadJob, Start-Transcript, Stop-Transcript, Unregister-ScheduledTask, Update-MpSignature.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/powershell-cmdlet.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

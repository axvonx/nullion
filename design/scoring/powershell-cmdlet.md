# Scoring: powershell-cmdlet (Name a PowerShell cmdlet)

416 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 189 (45%) | 167 | 0 |
| leak | 0 (0%) | 42 | 0 |
| race | 2 (0%) | 35 | 0 |
| heisenbug | 223 (54%) | 170 | 0 |

Same tier as today: 337/416 (81%).

## Off-by-one (2)

Get-Process 4.3 [0c 0q 0f 0s 0p], Write-Host 4.1 [0c 68q 0f 0s 0p]

## Null pointer exception (189)

Get-Help 4.0 [0c 0q 0f 0s 0p], Get-ChildItem 4.0 [0c 540q 0f 0s 0p], Get-Date 4.0 [0c 414q 1f 0s 0p], Where-Object 3.9 [0c 33q 0f 0s 0p], ForEach-Object 3.9 [0c 25753q 0f 0s 0p], Invoke-WebRequest 3.8 [0c 274q 0f 0s 0p], Get-Command 3.8 [0c 0q 0f 0s 0p], Remove-Item 3.8 [0c 154q 1f 0s 0p], Get-Content 3.7 [0c 25q 0f 0s 0p], Copy-Item 3.7 [0c 287q 1f 0s 0p], Select-Object 3.7 [0c 111q 0f 0s 0p], Sort-Object 3.7 [0c 28q 0f 0s 0p], Select-String 3.6 [0c 237q 0f 0s 0p], New-Object 3.6 [0c 26q 0f 0s 0p], Start-Process 3.6 [0c 264q 1f 0s 0p], Get-Location 3.5 [0c 19q 0f 0s 0p], Restart-Computer 3.5 [0c 0q 0f 0s 0p], Set-Location 3.5 [0c 203q 0f 0s 0p], New-Item 3.5 [0c 41q 0f 0s 0p], Stop-Process 3.5 [0c 0q 0f 0s 0p], ConvertTo-Json 3.5 [0c 32q 0f 0s 0p], ConvertFrom-Json 3.5 [0c 25q 0f 0s 0p], Get-Item 3.4 [0c 0q 0f 0s 0p], Import-Module 3.4 [0c 138q 0f 0s 0p], Write-Output 3.4 [0c 0q 3f 0s 0p], Get-Service 3.3 [0c 0q 0f 0s 0p], Get-WmiObject 3.3 [0c 191q 0f 0s 0p], Invoke-RestMethod 3.3 [0c 146q 0f 0s 0p], Rename-Item 3.3 [0c 0q 0f 0s 0p], Move-Item 3.3 [0c 0q 0f 0s 0p], Import-Csv 3.3 [0c 330q 0f 0s 0p], Export-Csv 3.3 [0c 158q 0f 0s 0p], Format-Table 3.2 [0c 233q 0f 0s 0p], Restart-Service 3.2 [0c 0q 0f 0s 0p], Get-EventLog 3.1 [0c 50q 0f 0s 0p], Test-Connection 3.1 [0c 0q 0f 0s 0p], Read-Host 3.1 [0c 31q 0f 0s 0p], Stop-Service 3.1 [0c 0q 0f 0s 0p], ConvertTo-Csv 3.1 [0c 0q 0f 0s 0p], Start-Service 3.1 [0c 0q 0f 0s 0p], Format-List 3.1 [0c 3q 0f 0s 0p], Install-Module 3.1 [0c 0q 0f 0s 0p], Get-Member 3.1 [0c 0q 0f 0s 0p], Test-NetConnection 3.0 [0c 0q 0f 0s 0p], Start-Sleep 3.0 [0c 0q 0f 0s 0p], Get-Module 3.0 [0c 0q 0f 0s 0p], Get-Credential 3.0 [0c 0q 0f 0s 0p], Measure-Object 3.0 [0c 8q 0f 0s 0p], Set-ExecutionPolicy 3.0 [0c 0q 0f 0s 0p], Clear-Content 3.0 [0c 0q 0f 0s 0p], Get-WinEvent 3.0 [0c 77q 0f 0s 0p], Invoke-Command 3.0 [0c 566q 0f 0s 0p], Test-Path 3.0 [0c 0q 1f 0s 0p], Stop-Computer 3.0 [0c 0q 0f 0s 0p], Send-MailMessage 3.0 [0c 0q 0f 0s 0p], Install-Package 3.0 [0c 0q 0f 0s 0p], Expand-Archive 2.9 [0c 0q 0f 0s 0p], Get-Random 2.9 [0c 0q 0f 0s 0p], Set-Content 2.9 [0c 0q 0f 0s 0p], ConvertFrom-Csv 2.9 [0c 0q 0f 0s 0p] ...

## Memory leak (0)



## Race condition (2)

Select-Xml 1.7 [0c 19q 0f 0s 0p], New-WebServiceProxy 1.4 [0c 24q 0f 0s 0p]

## Heisenbug (223)

Remove-Computer 2.0 [0c 0q 0f 0s 0p], Write-Debug 2.0 [0c 0q 0f 0s 0p], Start-Transcript 1.9 [0c 0q 0f 0s 0p], New-NetFirewallRule 1.9 [0c 0q 0f 0s 0p], Remove-LocalGroupMember 1.9 [0c 0q 0f 0s 0p], Remove-PSDrive 1.9 [0c 0q 0f 0s 0p], New-NetIPAddress 1.9 [0c 0q 0f 0s 0p], Import-Clixml 1.9 [0c 0q 0f 0s 0p], Format-Hex 1.9 [0c 0q 0f 0s 0p], Optimize-Volume 1.9 [0c 0q 0f 0s 0p], Exit-PSSession 1.9 [0c 0q 0f 0s 0p], Get-ItemPropertyValue 1.9 [0c 0q 0f 0s 0p], Enable-BitLocker 1.9 [0c 0q 0f 0s 0p], Get-ScheduledJob 1.9 [0c 0q 0f 0s 0p], Disconnect-PSSession 1.9 [0c 0q 0f 0s 0p], Repair-WindowsImage 1.9 [0c 0q 0f 0s 0p], Format-Volume 1.9 [0c 0q 0f 0s 0p], Register-ScheduledJob 1.9 [0c 0q 0f 0s 0p], Clear-ItemProperty 1.9 [0c 0q 0f 0s 0p], Suspend-Job 1.9 [0c 0q 0f 0s 0p], Disable-LocalUser 1.9 [0c 0q 0f 0s 0p], Measure-Command 1.9 [0c 0q 0f 0s 0p], Remove-Service 1.9 [0c 0q 0f 0s 0p], Remove-AppxPackage 1.8 [0c 0q 0f 0s 0p], Get-DnsClientServerAddress 1.8 [0c 0q 0f 0s 0p], Restore-Computer 1.8 [0c 0q 0f 0s 0p], New-Module 1.8 [0c 0q 0f 0s 0p], Enable-WindowsOptionalFeature 1.8 [0c 0q 0f 0s 0p], New-SelfSignedCertificate 1.8 [0c 0q 0f 0s 0p], Start-Transaction 1.8 [0c 0q 0f 0s 0p], ConvertFrom-String 1.8 [0c 0q 0f 0s 0p], Clear-Disk 1.8 [0c 0q 0f 0s 0p], Mount-DiskImage 1.8 [0c 4q 0f 0s 0p], Unregister-ScheduledTask 1.8 [0c 0q 0f 0s 0p], Get-WindowsUpdateLog 1.8 [0c 0q 0f 0s 0p], Invoke-History 1.8 [0c 0q 0f 0s 0p], Remove-LocalUser 1.8 [0c 0q 0f 0s 0p], Set-LocalGroup 1.8 [0c 0q 0f 0s 0p], Get-PnpDevice 1.8 [0c 0q 0f 0s 0p], Show-EventLog 1.8 [0c 0q 0f 0s 0p], New-LocalGroup 1.8 [0c 0q 0f 0s 0p], Save-Help 1.8 [0c 0q 0f 0s 0p], New-EventLog 1.8 [0c 0q 0f 0s 0p], Remove-LocalGroup 1.8 [0c 0q 0f 0s 0p], Repair-Volume 1.7 [0c 0q 0f 0s 0p], Start-MpScan 1.7 [0c 0q 0f 0s 0p], Move-ItemProperty 1.7 [0c 0q 0f 0s 0p], Get-UICulture 1.7 [0c 0q 0f 0s 0p], Export-PSSession 1.7 [0c 0q 0f 0s 0p], Enable-LocalUser 1.7 [0c 0q 0f 0s 0p], Rename-LocalUser 1.7 [0c 0q 0f 0s 0p], Add-VpnConnection 1.7 [0c 0q 0f 0s 0p], Set-WmiInstance 1.7 [0c 0q 0f 0s 0p], Get-MpThreatDetection 1.7 [0c 0q 0f 0s 0p], Add-PrinterDriver 1.7 [0c 0q 0f 0s 0p], Out-Printer 1.7 [0c 0q 0f 0s 0p], Get-PrintJob 1.7 [0c 0q 0f 0s 0p], Remove-PSSession 1.7 [0c 0q 0f 0s 0p], ConvertFrom-StringData 1.7 [0c 0q 0f 0s 0p], Add-AppxPackage 1.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

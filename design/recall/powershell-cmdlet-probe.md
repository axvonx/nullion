# Head-recall probe: powershell-cmdlet (Name a PowerShell cmdlet)

Head (6 probe answers with >= 1000 monthly Wikipedia views, topped up to 8 with the next most-viewed (a low-traffic category); probe written by claude-sonnet-5-5): 100% playable, bar 80%. All depths: 75 of 89 real probe answers are playable (84%); 0 only in the Inbox; 14 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- in-box Windows module cmdlets: Remove-AppxPackage, Get-Disk, Get-Volume, Get-MpComputerStatus, Get-NetIPAddress, Get-StoragePool, Get-NetEventSession, Get-DeliveryOptimizationStatus, Get-BitLockerVolume, Get-PnpDevice
- process, service and system cmdlets: Get-CimInstance, Get-WinEvent
- web, network and remoting cmdlets: Get-NetAdapter, Resolve-DnsName

## Inbox only (rejected in play until promoted)

## Judged
- Get-CimInstance (×1): **to the Inbox** as Get-CimInstance (npe): In-box CimCmdlets module cmdlet in both 5.1 and 7, widely used.
- Get-WinEvent (×1): **to the Inbox** as Get-WinEvent (npe): Microsoft.PowerShell.Diagnostics cmdlet for event logs, in both editions.
- Get-NetAdapter (×1): **to the Inbox** as Get-NetAdapter (leak): In-box NetAdapter module cmdlet, listed in the scope spec.
- Resolve-DnsName (×1): **to the Inbox** as Resolve-DnsName (leak): In-box DnsClient module cmdlet for DNS lookups.
- Remove-AppxPackage (×1): **to the Inbox** as Remove-AppxPackage (heisenbug): In-box Appx module cmdlet, named in the scope spec.
- Get-Disk (×1): **to the Inbox** as Get-Disk (leak): In-box Storage module cmdlet listing physical disks.
- Get-Volume (×1): **to the Inbox** as Get-Volume (leak): In-box Storage module cmdlet listing volumes.
- Get-MpComputerStatus (×1): **to the Inbox** as Get-MpComputerStatus (heisenbug): In-box Defender module cmdlet reporting antimalware status.
- Get-NetIPAddress (×1): **to the Inbox** as Get-NetIPAddress (race): In-box NetTCPIP module cmdlet listing IP addresses.
- Get-StoragePool (×1): **to the Inbox** as Get-StoragePool (heisenbug): In-box Storage module cmdlet for Storage Spaces pools.
- Get-NetEventSession (×1): **to the Inbox** as Get-NetEventSession (heisenbug): In-box NetEventPacketCapture module cmdlet on Windows.
- Get-DeliveryOptimizationStatus (×1): **to the Inbox** as Get-DeliveryOptimizationStatus (heisenbug): In-box DeliveryOptimization module cmdlet on Windows 10/11.
- Get-BitLockerVolume (×1): **to the Inbox** as Get-BitLockerVolume (race): In-box BitLocker module cmdlet on Windows.
- Get-PnpDevice (×1): **to the Inbox** as Get-PnpDevice (race): In-box PnpDevice module cmdlet listing Plug and Play devices.

## Covered
- Get-ChildItem
- Get-Content
- Set-Location
- Copy-Item
- Remove-Item
- Get-Item
- New-Item
- Test-Path
- Move-Item
- Rename-Item
- Set-Content
- Get-Location
- Get-ItemPropertyValue
- Clear-RecycleBin
- Get-Acl
- Convert-Path
- Where-Object
- ForEach-Object
- Select-Object
- Sort-Object
- Measure-Object
- Group-Object
- Compare-Object
- Select-String
- Tee-Object
- Add-Member
- Register-ObjectEvent
- Get-Unique
- Write-Host
- Out-File
- Format-Table
- ConvertTo-Json
- Export-Csv
- Write-Output
- Import-Csv
- Out-GridView
- Read-Host
- Format-Custom
- ConvertFrom-StringData
- Out-Printer
- Get-Process
- Stop-Process
- Get-Service
- Start-Process
- Restart-Computer
- Get-Date
- Get-WmiObject
- Get-EventLog
- Start-Service
- Get-HotFix
- Checkpoint-Computer
- Get-ControlPanelItem
- Register-WmiEvent
- Invoke-WebRequest
- Invoke-RestMethod
- Test-NetConnection
- Enter-PSSession
- Invoke-Command
- Test-Connection
- New-PSSession
- Enable-PSRemoting
- Register-PSSessionConfiguration
- Send-MailMessage
- Get-AppxPackage
- Get-Command
- Get-Help
- Get-Member
- Import-Module
- Set-ExecutionPolicy
- Get-Verb
- Get-Alias
- Invoke-Expression
- Get-PSCallStack
- Trace-Command
- Get-PSSnapin

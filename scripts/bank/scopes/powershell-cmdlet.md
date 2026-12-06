# Scope: Name a PowerShell cmdlet
id: powershell-cmdlet · by: claude (draft: the owner may veto any line)

A cmdlet, a compiled Verb-Noun command, that ships by default with Windows PowerShell 5.1 or PowerShell 7, including the cmdlets of the in-box Windows modules (Appx, NetTCPIP, Storage, Defender and the like) and not only the Microsoft.PowerShell.* modules. A cmdlet present in only one of the two editions still counts. Built-in aliases such as gci are accepted and mapped to their cmdlet. Add-on modules that must be installed separately do not count.

## Sub-kinds
- core cmdlets: Get-ChildItem, Get-Content, Set-Location, Copy-Item, Remove-Item, Get-Item
- pipeline and object cmdlets: Where-Object, ForEach-Object, Select-Object, Sort-Object, Measure-Object, Group-Object
- output and formatting cmdlets: Write-Host, Out-File, Format-Table, ConvertTo-Json, Export-Csv
- process, service and system cmdlets: Get-Process, Stop-Process, Get-Service, Restart-Computer, Get-WmiObject, Get-EventLog
- web, network and remoting cmdlets: Invoke-WebRequest, Invoke-RestMethod, Test-NetConnection, Get-NetAdapter, Enter-PSSession, Invoke-Command
- in-box Windows module cmdlets: Get-AppxPackage, Remove-AppxPackage, Get-Disk, Get-Volume, Get-MpComputerStatus, Get-NetIPAddress
- session, help and discovery cmdlets: Get-Command, Get-Help, Get-Member, Get-Verb, Import-Module

## In
- Any cmdlet shipped by default with Windows PowerShell 5.1 or PowerShell 7, whichever module it lives in, so Get-AppxPackage and Remove-AppxPackage are in.
- Cmdlets present in only one edition: Get-WmiObject and Get-EventLog (5.1 only) are in, as are cmdlets new to 7 (accept both).
- Built-in aliases (ls, dir, gci, cat), accepted and mapped to the cmdlet they stand for.
- Guesses matched case-insensitively; the Verb-Noun hyphen is required (get-process is fine).

## Out
- Add-on module cmdlets: Az, AzureAD, Microsoft Graph, ActiveDirectory/RSAT (Get-ADUser), Exchange, and anything installed from the PowerShell Gallery.
- External executables: ipconfig, ping, git, curl.exe.
- Functions that are not cmdlets: prompt, mkdir, help, more, Clear-Host, and user-defined functions. Get-Verb is a cmdlet and stays in.
- Bare nouns or verbs (Process, Get) and names missing the hyphen.
- Parameters, operators and language keywords (-Force, foreach, $PSVersionTable).
- Scripts, DSC resources and .NET methods.

## Examples
- off-by-one: Get-ChildItem, Get-Process, Write-Host, Where-Object, Get-Help
- npe: Select-Object, Invoke-WebRequest, Get-Content, Set-Location, Test-NetConnection, gci
- leak: Get-Service, Measure-Object, ConvertTo-Json, Get-AppxPackage, Enter-PSSession, Get-EventLog
- race: Get-WmiObject, Get-NetAdapter, Invoke-RestMethod, Get-Volume, Group-Object, Restart-Computer
- heisenbug: Get-MpComputerStatus, Get-NetIPAddress, Remove-AppxPackage, Get-Verb, Export-Csv

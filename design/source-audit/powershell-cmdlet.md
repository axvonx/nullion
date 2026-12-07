# Source audit: powershell-cmdlet (Name a PowerShell cmdlet)

Status draft, 320 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## in-box Windows module cmdlets · ~1 in bank · 10 verified missing

Missing: Remove-AppxPackage, Get-Disk, Get-Volume, Get-MpComputerStatus, Get-NetIPAddress, Get-StoragePool, Get-NetEventSession, Get-DeliveryOptimizationStatus, Get-BitLockerVolume, Get-PnpDevice


## process, service and system cmdlets · ~13 in bank · 2 verified missing

Missing: Get-CimInstance, Get-WinEvent

- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Management`: 90 entries, 89 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Management
- ~ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Diagnostics`: 6 entries, 0 already in the bank, 6 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (Get-WinEvent). New: Export Counter, Get Counter, Get WinEvent, Import Counter, Microsoft.PowerShell.Diagnostics, New WinEvent
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.LocalAccounts`: 16 entries, 15 already in the bank, 1 new, 94% of it already in the tiers. New: Microsoft.PowerShell.LocalAccounts

## web, network and remoting cmdlets · ~10 in bank · 2 verified missing

Missing: Get-NetAdapter, Resolve-DnsName

- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Core`: 66 entries, 63 already in the bank, 3 new, 96% of it already in the tiers. New: Clear Host, Microsoft.PowerShell, TabExpansion2
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.WSMan.Management`: 14 entries, 13 already in the bank, 1 new, 93% of it already in the tiers. New: Microsoft.WSMan.Management
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/7.4/Microsoft.PowerShell.Utility`: 117 entries, 116 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Utility

## core cmdlets · ~16 in bank · 0 verified missing

- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Management`: 90 entries, 89 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Management
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/7.4/Microsoft.PowerShell.Management`: 62 entries, 61 already in the bank, 1 new, 98% of it already in the tiers. New: Microsoft.PowerShell.Management
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Security`: 16 entries, 15 already in the bank, 1 new, 94% of it already in the tiers. New: Microsoft.PowerShell.Security

## pipeline and object cmdlets · ~12 in bank · 0 verified missing

- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Utility`: 108 entries, 107 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Utility
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/7.4/Microsoft.PowerShell.Utility`: 117 entries, 116 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Utility
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Core`: 66 entries, 63 already in the bank, 3 new, 96% of it already in the tiers. New: Clear Host, Microsoft.PowerShell, TabExpansion2

## output and formatting cmdlets · ~12 in bank · 0 verified missing

- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Utility`: 108 entries, 107 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Utility
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/7.4/Microsoft.PowerShell.Utility`: 117 entries, 116 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Utility
- ~ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Host`: 3 entries, 0 already in the bank, 3 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Microsoft.PowerShell, Start Transcript, Stop Transcript

## session, help and discovery cmdlets · ~11 in bank · 0 verified missing

- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Core`: 66 entries, 63 already in the bank, 3 new, 96% of it already in the tiers. New: Clear Host, Microsoft.PowerShell, TabExpansion2
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/7.4/Microsoft.PowerShell.Core`: 64 entries, 61 already in the bank, 3 new, 95% of it already in the tiers. New: Clear Host, Microsoft.PowerShell, TabExpansion2
- ✓ github `MicrosoftDocs/PowerShell-Docs reference/5.1/Microsoft.PowerShell.Utility`: 108 entries, 107 already in the bank, 1 new, 99% of it already in the tiers. New: Microsoft.PowerShell.Utility

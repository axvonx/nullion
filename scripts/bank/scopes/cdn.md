# Scope: Name a CDN (content delivery network) provider or service
id: cdn · by: claude (draft: the owner may veto any line)

A named content delivery network or CDN service: a distributed set of edge or cache servers that delivers content from near the user. It may be commercial, public or in-house, current or defunct. The answer must name a CDN, a CDN product or a company known for selling CDN service, not a general cloud provider, web host or caching software.

## Sub-kinds
- commercial CDN providers, large, small or regional: Akamai, Cloudflare, Fastly, Limelight, Bunny.net, KeyCDN, CDN77, CDNetworks, ChinaCache
- cloud-provider CDN products: CloudFront, Azure CDN, Azure Front Door, Google Cloud CDN, Alibaba Cloud CDN, Tencent Cloud CDN
- public library and free CDNs: jsDelivr, cdnjs, unpkg, Google Hosted Libraries, Microsoft Ajax CDN, BootstrapCDN, CoralCDN
- in-house content delivery networks: Netflix Open Connect, Google Global Cache, Steam content servers, Apple's CDN, Meta's FNA (Facebook Network Appliance)

## In
- Cloud-provider CDNs by product name, including Amazon CloudFront, Azure CDN, Google Cloud CDN, Alibaba Cloud CDN, Tencent Cloud CDN and Yandex Cloud CDN.
- Defunct, merged or rebranded CDNs, with old and new names as aliases: MaxCDN (NetDNA, StackPath CDN); EdgeCast (Verizon Digital Media Services); Limelight (Edgio); Level 3 CDN (Level 3, Lumen, CenturyLink CDN); also Speedera, Highwinds, Mirror Image, Digital Island.
- In-house networks only when they are documented as a CDN or content cache network. Bare "Netflix" is an alias for Open Connect, and bare "Steam" for Steam content servers (Steam CDN).
- Regional and small providers that sell CDN service: KeyCDN, CDN77, Yandex CDN, ChinaCache, CDNetworks, Gcore.
- Security vendors with a CDN product: Sucuri, Imperva (Incapsula).
- Public library CDNs, including defunct RawGit. "Bunny CDN" is an alias for Bunny.net.
- Company names known for CDN service: Akamai, Cloudflare, Fastly, Limelight.

## Out
- Bare "Amazon", "AWS", "Google", "Microsoft", "Azure", "Alibaba", "Tencent", "Yandex", "Oracle" or "Verizon": name the CDN product.
- General cloud providers and web hosts: DigitalOcean, Heroku, Netlify, Vercel, GitHub Pages.
- Other cloud or edge products that are not CDNs: S3, Route 53, AWS Global Accelerator, Lambda@Edge, Cloudflare Workers.
- P2P or decentralized protocols and storage: BitTorrent, IPFS, Filecoin.
- Pure security or DNS vendors or services with no CDN product: Quad9, OpenDNS, NS1.
- Caching, proxy and server software, even if used to build a CDN: Varnish, Squid, nginx, Apache Traffic Server.
- First-party services or networks not named as a CDN: Riot Direct (a network backbone), YouTube, Google Fonts.
- Download mirror sets and package registries: Debian mirrors, npm.
- API calls, config settings, hostnames and single edge locations: cdnjs.cloudflare.com, a PoP code.

## Examples
- off-by-one: Cloudflare, Akamai, CloudFront, Fastly
- npe: jsDelivr, cdnjs, Azure CDN, Google Cloud CDN, unpkg
- leak: Netflix Open Connect, Bunny.net, MaxCDN, Limelight, KeyCDN
- race: EdgeCast, CDN77, StackPath, CDNetworks, Google Global Cache
- heisenbug: CoralCDN, ChinaCache, Speedera, Mirror Image, Highwinds

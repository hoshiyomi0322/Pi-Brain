# IP
|Command|Description|
|:---:|:---:|
|`ip addr`|Show/manage IP addresses|
|`ip route`|Show/manage IP routing table|
|`ip link`|Show/manage IP network interfaces|

# Ping
|Command|Description|Example|
|:---:|:---:|:---:|
|`ping <Destination> [options...]`|Test network connectivity to `destination`|`ping google.com`|
- ### Options
    |Options|Description|
    |:---:|:---:|
    |`-c <count>`|Send a specific number of ping requests|
    |`-W <timeout>`|Time to Wait for a response|
    |`-i <interval>`|Interval between packets (seconds)|
    |`-s <size>`|Packet Size|

# Client URL (cURL)
|Command|Description|Example|
|:---:|:---:|:---:|
|`curl [options...] <URL>`|Fetch content from URL|`curl google.com`|
- ### Options
    |Options|Description|
    |:---:|:---:|
    |`-o <file_name>`|Download file|
    |`-O`|Download file|
    |`-L`|Follow the redirects (Location header)|
    |`-X {GET\|POST\|PUT\|DELETE\|PATCH}`|Specify [http request method](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/application-layer/http/http.md#http-method)|
    |`-H`|Header|
    |`-i`|include|
    |`-d`|data|
    |`-v`|verbose|
    |`-u`|user|
    |`-b`|Send Cookies to server|
    |`-c`|Save Cookies from response|

# Web get (Wget)
|Command|Description|
|:---:|:---:|
|`wget`|

# Netcat (nc)
|Command|Description|
|:---:|:---:|
|`nc <host> <port>`|Connect to a host|
|`nc -l <port>`|Listen on a port|

# Network Load (nload)
|Command|Description|
|:---:|:---:|
|`nload`||

# Interface Top (iftop)
|Command|Description|
|:---:|:---:|
|`iftop`||

# Network Statistics (netstat)
|Command|Description|
|:---:|:---:|
|`netstat`||

# vnStat
|Command|Description|
|:---:|:---:|
|`vnstat`||

# Socket Statistics (ss)
|Command|Description|
|:---:|:---:|
|`ss [options...]`|
- ### Options
    |Options|Description|
    |:---:|:---:|
    |`-t`|[TCP](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/transport-layer/tcp.md)|
    |`-u`|[UDP](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/transport-layer/udp.md)|
    |`-l`|Listening|
    |`-p`|Process|
    |`-n`|No [DNS](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/application-layer/dns.md)|
    |`-a`|All|
- ### Example
    ```bash
    ss -tulpn # View all listening TCP/UDP ports with process names
    ss -tunap
    ```

# Route
|Command|Description|
|:---:|:---:|
|`route`|

# Traceroute
|Command|Description|
|:---:|:---:|
|`traceroute`|

# Name Server Lookup (nslookup)
|Command|Description|
|:---:|:---:|
|`nslookup`|

# Domain Information Groper (dig)
|Command|Description|
|:---:|:---:|
|`dig <domain> [@server] [options...]`|
- ### Options
    |Options|Description|
    |:---:|:---:|
    |`A`||
    |`AAA`||
    |`MX`||
    |`NS`||
    |`CNAME`||
    |`TXT`||
    |`SOA`||
    |`ANY`||
    |`+short`||
    |`+answer`||
    |`+noall`||
    |`+trace`||
    |`+stats`||
    |`-f`||
    |`-x`||
    |`-p`||

# DIRB (Web Content Scanner)
|Command|Description|
|:---:|:---:|
|`dirb`|

# Interface Configuration (ifconfig)
|Command|Description|
|:---:|:---:|
|`ifconfig`||

# [Communication Protocol](/stem/it/computer-science/computer-networking/communication-protocol/communication-protocol.md)
- ### [SSH Command](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/application-layer/ssh.md#ssh-command)
- ### [FTP Command](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/application-layer/ftp.md#ftp-command)
- ### [SCP Command](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/application-layer/scp.md#scp-command)
- ### [Telnet Command](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/application-layer/telnet.md#telnet-command)
- ### [ARP Command](/stem/it/computer-science/computer-networking/communication-protocol/protocol-layer/other-protocol/arp.md#arp-command)

# Network Tools
- ### [Tcpdump](/stem/it/computer-science/computer-networking/network-tools/packet-sniffer/tcpdump.md)
- ### [Network Mapper (Nmap)](/stem/it/computer-science/computer-networking/network-tools/nmap.md)
- ### [Tailscale](/stem/it/computer-science/computer-networking/network-tools/tailscale.md)

# Linux Firewall
- ### [Uncomplicated Firewall (ufw)](./linux-firewall/ufw.md)
- ### [Firewalld](./linux-firewall/firewalld.md)
- ### [nftables](./linux-firewall/nftables.md)

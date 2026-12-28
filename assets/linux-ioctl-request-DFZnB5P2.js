var e=`# Name a Linux ioctl request
id: linux-ioctl-request · domain: os-systems · status: retired
> Any ioctl request constant defined in Linux uapi headers, such as those under linux/fs.h, linux/fd.h or asm-generic/ioctls.h.

## Inbox
- TCGETS (suggested: off-by-one)
- FIONREAD (suggested: off-by-one)
- BLKGETSIZE (suggested: off-by-one)
- FS_IOC_FIEMAP (suggested: heisenbug)
- FIFREEZE (suggested: heisenbug)
- BLKDISCARD (suggested: heisenbug)
- TIOCSTI (suggested: heisenbug)
`;export{e as default};
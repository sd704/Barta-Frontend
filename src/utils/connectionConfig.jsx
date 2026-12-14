import { UserPlus, UserMinus, UserX, Hourglass, Undo2, Ban, X, } from "lucide-react"

export const CONNECTION_ACTIONS = {
    connect: {
        type: "connect", label: "Connect", icon: UserPlus, variant: "primary",
        toast: {
            success: (fullName) => `Request sent to ${fullName}`,
            error: "Failed to send request!"
        }
    },
    ignore: {
        type: "ignore", label: "Ignore", icon: X, variant: "muted",
        toast: {
            success: (fullName) => `Ignored ${fullName}`,
            error: ""
        }
    },
    accept: {
        type: "accept", label: "Accept", icon: UserPlus, variant: "primary",
        toast: {
            success: (fullName) => `You're now connected to ${fullName}`,
            error: "Failed to accept request!"
        }
    },
    reject: {
        type: "reject", label: "Reject", icon: UserX, variant: "muted",
        toast: {
            success: (fullName) => `Connection request from ${fullName} rejected`,
            error: "Failed to reject request!"
        }
    },
    withdraw: {
        type: "withdraw", label: "Withdraw", icon: Hourglass, variant: "muted",
        toast: {
            success: (fullName) => `Connection request to ${fullName} withdrawn`,
            error: "Failed to withdraw request!"
        }
    },
    remove: {
        type: "remove", label: "Remove", icon: UserMinus, variant: "muted",
        toast: {
            success: (fullName) => `Removed ${fullName} from your connections`,
            error: "Failed to remove connection!"
        }
    },
    block: {
        type: "block", label: "Block", icon: Ban, variant: "muted",
        toast: {
            success: (fullName) => `${fullName} blocked successfully`,
            error: "Failed to block user!"
        }
    },
    unblock: {
        type: "unblock", label: "Unblock", icon: Undo2, variant: "muted",
        toast: {
            success: (fullName) => `${fullName} un-blocked successfully`,
            error: "Failed to unblock user!"
        }
    }
}

export const CONNECTION_TABS = {
    discover: {
        label: "Discover",
        actions: ["connect", "ignore"],
        filter: (user, myUid) => ([null, '', 'withdraw', 'rejected', 'remove'].includes(user.connectionData.status) && !user.connectionData.blockedByMe),
        connectionData: (user, myUid) => { return { status: null, senderId: null, blockedByMe: false, } }
    },
    received: {
        label: "Received",
        actions: ["accept", "reject"],
        filter: (user, myUid) => (user.connectionData.status === 'interested' && user.connectionData.senderId !== myUid && !user.connectionData.blockedByMe),
        connectionData: (user, myUid) => { return { status: 'interested', senderId: user._id, blockedByMe: false, } }
    },
    pending: {
        label: "Pending",
        actions: ["withdraw"],
        filter: (user, myUid) => (user.connectionData.status === 'interested' && user.connectionData.senderId === myUid && !user.connectionData.blockedByMe),
        connectionData: (user, myUid) => { return { status: 'interested', senderId: myUid, blockedByMe: false, } }
    },
    connected: {
        label: "Connected",
        actions: ["remove", "block"],
        filter: (user, myUid) => (user.connectionData.status === 'accepted' && !user.connectionData.blockedByMe),
        connectionData: (user, myUid) => { return { status: 'accepted', senderId: null, blockedByMe: false, } }
    },
    blocked: {
        label: "Blocked",
        actions: ["unblock"],
        filter: (user, myUid) => (user.connectionData.blockedByMe),
        connectionData: (user, myUid) => { return { status: null, senderId: null, blockedByMe: true, } }
    }
}

// CONNECTION_TABS -> filter() to identify which tab the user belongs to from mixed list
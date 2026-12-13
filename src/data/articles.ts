export interface Article {
    id: string,
    title: string,
    description: string,
    chips: string[]
    article: string
}


export const ARTICLES: Article[] = [
    {
        id: "the-need-for-spanning-tree",
        title: "The need for Spanning Tree",
        description: "Redundancy without proper control can lead to broadcast storms, which can take a network down.",
        chips: ["Spanning Tree", "Redundancy", "Broadcast Storm", "LAN"],
        article: 'https://learn.withabran.com/notes/network-engineering/spanning-tree-protocol/the-need-for-spanning-tree'
    },
    {
        id: "spanning-tree-protocol",
        title: "Spanning Tree Protocol",
        description: "Spanning Tree is a layer 2 protocol that prevents the formation of loops in redundant Local Area Network (LAN) designs.",
        chips: ["Spanning Tree", "Redundancy", "LAN"],
        article: "https://learn.withabran.com/notes/network-engineering/spanning-tree-protocol/classical-spanning-tree"
    }
]
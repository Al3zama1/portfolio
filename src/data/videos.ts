/**
 * Tutorial videos filmed on real Cisco equipment. Add, remove or reorder freely.
 * Leave `video` as "" until the video is on YouTube; the card then shows `coming`.
 */
export interface Video {
  id: string;
  /** Small badge on the card thumbnail. */
  label: string;
  title: string;
  description: string;
  chips: string[];
  /** YouTube link. The "Watch Video" button only shows when this is set. */
  video?: string;
  /** id of a lab in LABS. Its knowledge base walkthrough is linked when it has one. */
  labId?: string;
  coming?: string;
}

export const VIDEOS: Video[] = [
  {
    id: "configure-a-cisco-switch",
    label: "Real hardware",
    title: "Configure a Cisco switch from scratch",
    description:
      "Cable the switch, connect to the console, and set the hostname, VLANs, a trunk and interface descriptions.",
    chips: ["Console access", "VLANs", "Trunking"],
    labId: "secure-multi-vlan-office-network",
    video: "",
    coming: "Video coming soon",
  },
  {
    id: "configure-a-cisco-router",
    label: "Real hardware",
    title: "Configure a Cisco router",
    description:
      "Set up interfaces, routing and DHCP relay on a physical router, then test connectivity end to end.",
    chips: ["Interfaces", "OSPF", "DHCP relay"],
    video: "",
    coming: "Video coming soon",
  },
  {
    id: "ssh-into-network-devices",
    label: "Real hardware",
    title: "How to SSH into network devices",
    description:
      "Generate keys, create a local user, limit access with a VTY ACL, and log in from a laptop.",
    chips: ["SSH v2", "Local users", "VTY ACL"],
    labId: "secure-multi-vlan-office-network",
    video: "",
    coming: "Video coming soon",
  },
  {
    id: "automate-switch-configuration",
    label: "Real hardware",
    title: "Automate switch configuration with Python",
    description:
      "Push the same configuration to a real switch with Netmiko and templates, then verify the result.",
    chips: ["Python", "Netmiko", "Jinja2"],
    video: "",
    coming: "Video coming soon",
  },
  {
    id: "port-security-and-dhcp-snooping",
    label: "Real hardware",
    title: "Port security and DHCP snooping on a real switch",
    description:
      "Trigger a port-security violation and block a rogue DHCP server on physical access ports.",
    chips: ["Port security", "DHCP snooping"],
    labId: "secure-multi-vlan-office-network",
    video: "",
    coming: "Video coming soon",
  },
  {
    id: "backup-and-password-recovery",
    label: "Real hardware",
    title: "Back up configs and recover a lost password",
    description:
      "Save running configs to a TFTP server, then recover access to a locked switch. A simulator cannot show this.",
    chips: ["TFTP backup", "Password recovery"],
    video: "",
    coming: "Video coming soon",
  },
];

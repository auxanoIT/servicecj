import { industries } from "./industries";

// Service headings and subservice proposals supplied by the client.
export const serviceGroups = [
  {
    "slug": "equipment-supply",
    "title": "Laptop & Desktop Sales",
    "text": "New and pre-owned laptops and desktop computers for personal, educational and business use. Ask about specifications, availability and pricing.",
    "image": "/images/menu-equipment.webp",
    "items": [
      {
        "slug": "laptops-desktops",
        "title": "Laptops & desktop computers",
        "text": "New and pre-owned laptops and desktops, selected around your requirements and budget. Ask for current specifications, availability and pricing."
      },
      {
        "slug": "accessories-storage",
        "title": "Accessories & storage",
        "text": "Keyboards, wired and wireless mice, mouse pads, laptop stands, flash drives, external drives, HDMI and VGA cables, adapters and power accessories."
      },
      {
        "slug": "networking-equipment",
        "title": "Networking & IT equipment",
        "text": "Routers, switches, storage devices and other IT essentials. Discuss the equipment your workspace needs."
      },
      {
        "slug": "bulk-equipment-supply",
        "title": "Bulk equipment supply",
        "text": "Individual and bulk equipment supply for businesses, schools and institutions. Contact our team about computer, printer and IT equipment purchase requirements."
      }
    ]
  },
  {
    "slug": "repairs-maintenance",
    "title": "Computer Repairs & Upgrades",
    "text": "Diagnostics, repairs and suitable upgrades for laptops and desktop computers.",
    "image": "/images/menu-repairs.webp",
    "items": [
      {
        "slug": "laptop-desktop-repairs",
        "title": "Laptop & desktop repairs",
        "text": "Diagnosis and repair of hardware faults, software issues, performance problems and other technical challenges."
      },
      {
        "slug": "computer-upgrades",
        "title": "RAM & storage upgrades",
        "text": "Hardware upgrades, including RAM and storage expansion, based on device compatibility and your requirements."
      },
      {
        "slug": "system-optimisation",
        "title": "System optimisation",
        "text": "Operating system installation, software configuration and performance improvements."
      }
    ]
  },
  {
    "slug": "upgrades-maintenance",
    "title": "IT Equipment Maintenance",
    "text": "Scheduled inspections, servicing and maintenance to keep IT equipment in good working condition.",
    "image": "/images/menu-repairs.webp",
    "items": [
      {
        "slug": "preventive-maintenance",
        "title": "Preventive IT Maintenance",
        "text": "Scheduled inspections and servicing to identify potential issues and reduce avoidable downtime."
      },
      {
        "slug": "corrective-maintenance",
        "title": "Corrective IT Maintenance",
        "text": "Assessment and corrective work for IT equipment faults, with the proposed solution and costs explained before work proceeds."
      },
      {
        "slug": "maintenance-arrangements",
        "title": "Corporate IT Maintenance Contracts",
        "text": "Discuss monthly, quarterly or annual maintenance arrangements shaped around your organisation. Scope and service levels are agreed individually."
      },
      {
        "slug": "hardware-maintenance",
        "title": "Computer Hardware Maintenance",
        "text": "Inspection, servicing and maintenance of laptop and desktop hardware, based on equipment condition and requirements."
      },
      {
        "slug": "server-network-maintenance",
        "title": "Server & Network Equipment Maintenance",
        "text": "Maintenance and troubleshooting for servers and related network equipment."
      },
      {
        "slug": "installation-relocation",
        "title": "IT Equipment Relocation",
        "text": "Technical help with office moves, equipment disconnection, movement, reconnection and workstation setup."
      }
    ]
  },
  {
    "slug": "printer-copier-support",
    "title": "Printer & Copier Support",
    "text": "Printer and copier diagnostics, troubleshooting, servicing and maintenance, with specialised repairs referred where necessary.",
    "image": "/images/menu-repairs.webp",
    "items": [
      {
        "slug": "printers",
        "title": "Printers & printing equipment",
        "text": "Printers and related equipment for home and office use, with setup and configuration where required."
      },
      {
        "slug": "printer-repairs",
        "title": "Printer & copier support",
        "text": "Diagnostics, troubleshooting, servicing and repairs. Specialised repairs may be referred where necessary."
      },
      {
        "slug": "printer-setup",
        "title": "Printer setup & connectivity",
        "text": "Printer installation, configuration and help with connection issues across your devices and network."
      }
    ]
  },
  {
    "slug": "network-infrastructure",
    "title": "Networking & IT Infrastructure",
    "text": "Setup, configuration and support for the systems that connect your workplace.",
    "image": "/images/menu-corporate.webp",
    "items": [
      {
        "slug": "network-setup",
        "title": "Network Design & Installation",
        "text": "Discuss your connectivity requirements and the design, installation and configuration of a suitable network."
      },
      {
        "slug": "structured-cabling",
        "title": "Structured Network Cabling",
        "text": "Structured cabling and organised connectivity for workstations and network equipment."
      },
      {
        "slug": "wireless-networks",
        "title": "Wireless Network Solutions",
        "text": "Wireless network setup, configuration and troubleshooting based on your workspace requirements."
      },
      {
        "slug": "router-switch-configuration",
        "title": "Router & Switch Configuration",
        "text": "Setup and configuration of routers and switches to support your network."
      },
      {
        "slug": "firewall-configuration",
        "title": "Firewall Installation & Configuration",
        "text": "Installation and configuration of firewalls according to the agreed network requirements."
      },
      {
        "slug": "servers-storage",
        "title": "Server Installation & Configuration",
        "text": "Installation and configuration of servers and related infrastructure for your organisation."
      },
      {
        "slug": "data-storage",
        "title": "Data Storage Solutions",
        "text": "Discuss suitable storage devices, capacity and configuration for your technology requirements."
      },
      {
        "slug": "network-maintenance",
        "title": "Network Troubleshooting & Maintenance",
        "text": "Diagnosis of connectivity issues and maintenance of network equipment to keep your workplace connected."
      }
    ]
  },
  {
    "slug": "cctv-security",
    "title": "CCTV & Security Solutions",
    "text": "The following CCTV and security subservices are proposed and subject to confirmation. Contact our team to discuss availability and scope.",
    "image": "/images/menu-cctv.webp",
    "items": [
      {
        "slug": "camera-installation",
        "title": "CCTV Camera Installation",
        "text": "Proposed service — subject to confirmation. Discuss camera installation requirements for your property. Availability and scope will be confirmed before any work is agreed."
      },
      {
        "slug": "ip-surveillance",
        "title": "IP Camera & Surveillance Systems",
        "text": "Proposed service — subject to confirmation. Discuss your IP camera and surveillance system requirements. Availability and scope will be confirmed before any work is agreed."
      },
      {
        "slug": "residential-cctv",
        "title": "Residential CCTV Solutions",
        "text": "Proposed service — subject to confirmation. Discuss CCTV requirements for your home or residential property. Availability and scope will be confirmed before any work is agreed."
      },
      {
        "slug": "commercial-cctv",
        "title": "Commercial CCTV Solutions",
        "text": "Proposed service — subject to confirmation. Discuss CCTV requirements for your office or commercial premises. Availability and scope will be confirmed before any work is agreed."
      },
      {
        "slug": "remote-monitoring",
        "title": "Remote Video Monitoring Solutions",
        "text": "Proposed service — subject to confirmation. Discuss your requirements for viewing and monitoring video remotely. Availability and scope will be confirmed before any work is agreed."
      },
      {
        "slug": "cctv-maintenance",
        "title": "CCTV Maintenance & Upgrades",
        "text": "Proposed service — subject to confirmation. Discuss maintenance or upgrade requirements for an existing CCTV system. Availability and scope will be confirmed before any work is agreed."
      }
    ]
  },
  {
    "slug": "technical-support",
    "title": "IT Consultancy & Technical Support",
    "text": "Practical IT advice and technical assistance for individuals, businesses and organisations.",
    "image": "/images/menu-corporate.webp",
    "items": [
      {
        "slug": "it-consultancy",
        "title": "IT Consultancy Services",
        "text": "Practical guidance on your technology requirements, priorities and options before deciding on the next steps."
      },
      {
        "slug": "corporate-support",
        "title": "Corporate IT Support",
        "text": "Hardware, software, printer and infrastructure assistance shaped around your organisation’s operational needs."
      },
      {
        "slug": "remote-onsite-support",
        "title": "On-Site Technical Support",
        "text": "Technical assistance at your premises, arranged according to location, the issue and project requirements."
      },
      {
        "slug": "remote-support",
        "title": "Remote IT Support",
        "text": "Remote technical assistance where the nature of the issue allows it. Contact our team to arrange support."
      },
      {
        "slug": "software-support",
        "title": "Software Installation & Configuration",
        "text": "Operating system and software installation, configuration and troubleshooting."
      },
      {
        "slug": "data-recovery-backup",
        "title": "Data Recovery & Backup",
        "text": "Help with recovering lost or inaccessible files and setting up backups for your important data. Recovery options depend on the device’s condition and assessment."
      },
      {
        "slug": "infrastructure-assessment",
        "title": "IT Infrastructure Assessment",
        "text": "Review your existing technology environment and discuss issues, priorities and suitable next steps."
      },
      {
        "slug": "managed-support",
        "title": "Managed IT Support Services",
        "text": "Discuss an ongoing technical support arrangement tailored to your organisation. Scope and service levels are agreed individually."
      },
      {
        "slug": "troubleshooting",
        "title": "Troubleshooting & malware issues",
        "text": "Assistance with system faults, software problems, viruses, malware issues and general IT difficulties."
      }
    ]
  }
];
export const businessServices=serviceGroups.map(group=>({title:group.title,text:group.text,href:'/services/'+group.slug}));
export const businessIndustries = industries.map(({ slug, title, text }) => ({ slug, title, text }));
export const resourceLinks=[{title:'Insights & articles',text:'Technology guidance and updates.',href:'/resources/insights'},{title:'Equipment guides',text:'Advice for choosing your next laptop or desktop.',href:'/resources/insights/buying-computers'},{title:'Frequently asked questions',text:'Answers about products, requests and support.',href:'/faq'}];

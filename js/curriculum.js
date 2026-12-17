/* Source unique de vérité pour les parcours, modules et métadonnées. */
(function (root) {
root.CURRICULUM = {
  ccna1: {
    label: "CCNA 1",
    title: "Introduction aux réseaux",
    desc: "Les fondamentaux : modèles réseau, Ethernet, adressage IP et sécurité de base.",
    icon: "network",
    modules: [
      { id: "module1", name: "Modules 1 & 3", topic: "Connectivité des réseaux de base et communications", count: 55, icon: "network" },
      { id: "module2", name: "Modules 4 & 7", topic: "Concepts d’Ethernet", count: 62, icon: "ethernet" },
      { id: "module3", name: "Modules 8 & 10", topic: "Communication entre les réseaux", count: 56, icon: "plug" },
      { id: "module4", name: "Modules 11 & 13", topic: "Adressage IP", count: 52, icon: "stack" },
      { id: "module5", name: "Modules 14 & 15", topic: "Communications des applications du réseau", count: 55, icon: "layers" },
      { id: "module6", name: "Modules 16 & 17", topic: "Création et sécurisation d’un réseau de petite taille", count: 56, icon: "shield" },
      { id: "module7", name: "Examen final", topic: "Examen final du cours CCNA 1 (ITNv7)", count: 140, icon: "trophy" }
    ]
  },
  ccna2: {
    label: "CCNA 2",
    title: "Commutation, routage et sans-fil",
    desc: "VLAN, routage inter-VLAN, réseaux redondants, sécurité de couche 2 et WLAN.",
    icon: "router",
    modules: [
      { id: "module1", name: "Modules 1 & 4", topic: "Concepts de commutation, VLAN et routage inter-VLAN", count: 63, icon: "router" },
      { id: "module2", name: "Modules 5 & 6", topic: "Réseaux redondants", count: 48, icon: "redundant" },
      { id: "module3", name: "Modules 7 & 9", topic: "Réseaux disponibles et fiables", count: 50, icon: "shield-check" },
      { id: "module4", name: "Modules 10 & 13", topic: "Sécurité de couche 2 et réseau sans fil (WLAN)", count: 71, icon: "wifi" },
      { id: "module5", name: "Modules 14 & 16", topic: "Concepts de routage et configuration", count: 54, icon: "route" },
      { id: "module6", name: "Examen final", topic: "Examen final du cours CCNA 2", count: 168, icon: "trophy" }
    ]
  },
  ccna3: {
    label: "CCNA 3",
    title: "Réseaux d’entreprise, sécurité et automatisation",
    desc: "OSPF, sécurité des réseaux et ACL, technologies WAN, supervision, dépannage et automatisation.",
    icon: "route",
    modules: [
      { id: "module1", name: "Modules 1 & 2", topic: "Concepts et configuration d’OSPF", count: 44, icon: "route" },
      { id: "module2", name: "Modules 3 & 5", topic: "Sécurité des réseaux", count: 56, icon: "shield" },
      { id: "module3", name: "Modules 6 & 8", topic: "Concepts WAN", count: 52, icon: "network" },
      { id: "module4", name: "Modules 9 & 12", topic: "Optimisation, surveillance et dépannage des réseaux", count: 53, icon: "chart" },
      { id: "module5", name: "Modules 13 & 14", topic: "Technologies de réseau émergentes", count: 34, icon: "layers" },
      { id: "module6", name: "Examen final", topic: "Examen final du cours CCNA 3 (ENSAv7)", count: 127, icon: "trophy" }
    ]
  },
  ccnp: {
    label: "CCNP",
    title: "Entreprise (ENCOR 350-401 et ENARSI 300-410)",
    desc: "Le tronc commun ENCOR (architecture, virtualisation, infrastructure, assurance, sécurité, automatisation) et l’examen de routage avancé ENARSI.",
    icon: "layers",
    isNew: true,
    warning: "Les questions sont en anglais, comme à l’examen, et proviennent des dépôts communautaires github.com/cristiantorvil/CCNP et github.com/Gidi420/ccnp-quiz. Les réponses ne sont pas garanties exactes. Vérifiez toujours avec des sources fiables.",
    modules: [
      { id: "module1", name: "Domaine 1", topic: "Architecture", count: 176, icon: "layers" },
      { id: "module2", name: "Domaine 2", topic: "Virtualisation", count: 122, icon: "stack" },
      { id: "module3", name: "Domaine 3", topic: "Infrastructure", count: 304, icon: "route" },
      { id: "module4", name: "Domaine 4", topic: "Assurance réseau", count: 111, icon: "chart" },
      { id: "module5", name: "Domaine 5", topic: "Sécurité", count: 152, icon: "shield" },
      { id: "module6", name: "Domaine 6", topic: "Automatisation et IA", count: 170, icon: "bolt" },
      { id: "module7", name: "ENCOR", topic: "Questions type examen ENCOR, tous domaines", count: 160, icon: "trophy" },
      { id: "module8", name: "ENARSI", topic: "Routage avancé : OSPF, EIGRP, BGP, redistribution, MPLS, VPN, sécurité", count: 148, icon: "route" }
    ]
  },
  csna: {
    label: "CSNA",
    title: "Certified Stormshield Network Administrator",
    desc: "Administration des firewalls Stormshield Network Security (SNS) : politiques de filtrage et de routage, authentification et réseaux VPN.",
    icon: "shield",
    warning: "Les questions sont proposées uniquement à titre éducatif. Les réponses ne sont pas garanties exactes. Vérifiez toujours avec des sources fiables.",
    modules: [
      { id: "module1", name: "Quiz CSNA", topic: "Entraînement aux compétences d’administration Stormshield SNS", count: 146, icon: "shield" }
    ]
  },
  csne: {
    label: "CSNE",
    title: "Certified Stormshield Network Expert",
    desc: "Exploitation avancée des firewalls Stormshield SNS : prévention d’intrusions, PKI, VPN IPSec par certificat et haute disponibilité.",
    icon: "shield-check",
    warning: "Les questions sont proposées uniquement à titre éducatif. Les réponses ne sont pas garanties exactes. Vérifiez toujours avec des sources fiables.",
    modules: [
      { id: "module1", name: "Quiz CSNE", topic: "Entraînement aux compétences expertes Stormshield SNS", count: 96, icon: "shield-check" }
    ]
  }
};
})(typeof window !== "undefined" ? window : globalThis);

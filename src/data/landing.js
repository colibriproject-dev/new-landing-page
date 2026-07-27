import { CheckCircle2, Cloud, Database, Eye, Folder, Globe2, Heart, MessageSquare, Target, Zap } from '@lucide/vue';

export const features = [
    {
        icon: Cloud,
        title: 'Múltiplas cloud`s',
        description: 'Integração com as principais nuvens do mercado, como AWS e GCP.'
    },
    {
        icon: MessageSquare,
        title: 'Comunicação assíncrona (Mensageria)',
        description: 'Envio de mensagens pelos provedores de nuvem AWS SNS/SWS, GCP PUB/SUB e RabbitMQ.'
    },
    {
        icon: Database,
        title: 'Banco de dados',
        description: 'Integração ao PostgreSQL.'
    },
    {
        icon: Folder,
        title: 'Armazenamento',
        description: 'Armazenamento em nuvem integração com AWS S3 e GCP Storage.'
    },
    {
        icon: Globe2,
        title: 'Comunicação síncrona (HTTP)',
        description: 'Servidor e cliente http de fácil configuração que garantem baixo tempo de resposta.'
    },
    {
        icon: Zap,
        title: 'Desenvolvimento ágil',
        description: 'Desenvolvimento facilitado por meio de instruções com alto nível de abstração.'
    }
];

export const reasons = [
    {
        number: '01',
        title: 'Velocidade e desempenho',
        description:
            'Com o Projeto Colibri, você terá um desempenho de ponta em suas aplicações, graças à sua execução rápida e à sua capacidade de lidar com múltiplas tarefas simultaneamente'
    },
    {
        number: '02',
        title: 'Facilidade de uso',
        description:
            'O SDK em Golang do Projeto Colibri foi projetado para ser simples e intuitivo, permitindo que você se concentre no que realmente importa: desenvolver aplicações incríveis e inovadoras.'
    },
    {
        number: '03',
        title: 'Compatibilidade',
        description:
            'A linguagem Golang é compatível com uma ampla gama de sistemas operacionais e plataformas, facilitando a integração com outros sistemas e a portabilidade do seu código.'
    },
    {
        number: '04',
        title: 'Comunidade ativa e crescente',
        description: 'Junte-se a uma comunidade de desenvolvedores apaixonados e experientes que estão sempre dispostos a ajudar e compartilhar conhecimentos sobre a linguagem.'
    },
    {
        number: '05',
        title: 'Suporte e atualizações crescentes',
        description:
            'O Golang é mantido por uma equipe dedicada do Google, garantindo atualizações regulares e melhorias contínuas na linguagem e o SDK do Projeto Colibri acompanha essas atualizações.'
    }
];

export const plans = [
    {
        id: 'free',
        name: 'Plano gratuito',
        badge: 'Grátis',
        description: 'Acesso a documentação que contém',
        features: ['Acesso gratuito à documentação', 'Acesso gratuito à repositório de exemplos'],
        variant: 'light'
    },
    {
        id: 'advanced',
        name: 'Plano avançado',
        badge: 'Fale conosco',
        description: 'Consultorias e mentorias 1 vez ao mês',
        features: [
            'Acesso a documentação',
            'Suporte assíncrono',
            'Consultoria em grupo remoto',
            'Mentoria em grupo metodologia ageis',
            'Prioridade em pull request',
            'Acesso a repositórios exclusivos',
            'Suporte exclusivo',
            'Faça parte do conselho',
            'Consultoria remota individual',
            'Mentoria individual em metodologia ageis'
        ],
        variant: 'dark'
    }
];

export const purposeItems = [
    {
        icon: Target,
        title: 'Missão',
        description: 'Ser a melhor comunidade de programação e metodologia, cumprindo o dever de gerar aprendizado e produtividade.'
    },
    {
        icon: Eye,
        title: 'Visão',
        description: 'Fornecer às pessoas os meios para se tornarem melhores profissionais por meio de nosso ecossistema.'
    },
    {
        icon: Heart,
        title: 'Valores',
        description: 'Colaboração, Inovação e Produtividade.'
    }
];

export const checkIcon = CheckCircle2;

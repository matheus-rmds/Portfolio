<div align="center">

# Matheus Rocha - Portfólio

**Desenvolvedor Fullstack** - C#/.NET e Angular

[LinkedIn](https://www.linkedin.com/in/matheus-rmds/) | [E-mail](mailto:matheusrmds2023@gmail.com)

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)

<img src="docs/desktop.png" alt="Portfólio no computador, no tema escuro" width="800">

</div>

## Sobre o projeto

Site pessoal que reúne minha experiência, formação e principais projetos. Foi construído com foco em leitura rápida, bom uso no celular e facilidade de manutenção.

## Destaques técnicos

- **Componentes standalone do Angular:** um para cada seção.
- **Conteúdo separado da interface:** textos, projetos e links ficam em um único arquivo tipado.
- **Seções configuráveis:** a ordem na página e no menu vem de uma lista.
- **Tema claro e escuro:** com a preferência salva no navegador.
- **Menu responsivo:** que destaca a seção atual durante a rolagem.

## Celular

<div align="center">
  <img src="docs/mobile.png" alt="Portfólio no celular" width="280">
</div>

## Como rodar

Requisito: Node.js 22 ou superior.

```bash
git clone https://github.com/matheus-rmds/Portfolio.git
cd Portfolio
npm install
npm start
```

Acesse `http://localhost:4200`. Para gerar a versão de produção, use `npm run build`.

## Estrutura

```
src/
├── app/
│   ├── components/   # uma pasta por seção
│   ├── data/         # conteúdo do site
│   └── models/       # tipos TypeScript
└── styles.css        # temas e layout
public/               # imagens, logos e currículo
docs/                 # imagens para o README
```

## Publicação

Deploy contínuo no Netlify, configurado em `netlify.toml`.

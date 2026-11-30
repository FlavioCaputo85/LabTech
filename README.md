<div align="center">
<img src="assets/logo.svg" alt="LabTech" width="260">

# LabTech

**Treine o que o mercado pede. Suba de fase conforme acerta.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)
![Dependências](https://img.shields.io/badge/depend%C3%AAncias-0-111?style=for-the-badge)

</div>

---

## Sobre

O **LabTech** (evolução do JS Motion Lab) é um lobby de treino de programação para os alunos da SPTech: cada
tecnologia tem uma **trilha de fases estilo Duolingo**, com exercícios práticos que rodam código de verdade,
provas por unidade, docs estilo MDN e (em breve) videoaulas e resumos.

## Estado atual

| Tecnologia | Status |
|---|---|
| JavaScript | Disponível (trilha, treino livre, docs, nível, perfil) |
| Python, C#, SQL/Banco de dados | No lobby como "em breve" |

### O que mudou na v2 (LabTech)

- **Lobby** na home: cards por tecnologia com progresso.
- **Trilha** (`#/path`): fases em zigue-zague; cada fase só libera depois da anterior. Prova da unidade libera com **>= 70%**.
  XP (10 por exercício, 50 por prova), sequência de dias e % da trilha.
- **Treino livre** (`#/train`) continua aberto, sem bloqueio.
- Nova identidade: nome, logo (`assets/logo.svg`) e paleta (teal `#2dd4bf` + violeta `#8b5cf6`).
- Idioma padrão agora é **pt-BR**.
- Progresso antigo (`jsml`) é lido automaticamente; novo armazenamento usa `labtech`.

## Estrutura

```
LabTech/
├── index.html
├── css/
│   ├── style.css      # base herdada do JS Motion Lab (paleta via --brand / --brand2)
│   └── labtech.css    # lobby e trilha
├── js/
│   ├── script.js      # motor: exercícios, provas, docs, progresso, rotas
│   └── labtech.js     # lobby + trilha (usa o motor do script.js)
├── assets/logo.svg
└── README.md
```

## Como rodar

Abra o `index.html` no navegador, ou sirva a pasta: `npx serve .`

## Próximos passos

- [ ] Separar exercícios/docs por tecnologia (um arquivo de dados por trilha) para plugar Python, C# e SQL
- [ ] Mais exercícios (hoje 18 nós na trilha de JS)
- [ ] Backend e contas reais (hoje tudo fica no `localStorage`), necessário para integrar com o site da sala
- [ ] Videoaulas e resumos por tecnologia
- [ ] Decidir se mantém ES/FR/DE ou foca em pt-BR + en

## Autor

**Flávio Caputo** · [GitHub](https://github.com/FlavioCaputo85) · [Repositório](https://github.com/FlavioCaputo85/JS-Lab)

//
const meusProjetos = [
    {
        nome: "E-commerce Tech",
        descricao: "Loja virtual desenvolvida com foco em acessibilidade.",
        link: "https://github.com/mikaelalvesdasilva53-byte"
    },
    {
        nome: "Portfólio Profissional",
        descricao: "Este projeto atual, construído como MVP para a faculdade.",
        link: "https://uespi.br/uapi/"
    },
    {
        nome: "Análise de Dados",
        descricao: "Sistema corporativo para visualização de métricas.",
        link: "https://gemini.google.com/app?hl=pt-BR"
    }
];

// 
const container = document.getElementById('lista-projetos');

meusProjetos.forEach(projeto => {
    // Cria o elemento do projeto
    const html = `
        <div class="card">
            <h3 style="color: #00d2ff; margin-bottom: 10px">${projeto.nome}</h3>
            <p style="font-size: 0.9rem; opacity: 0.8">${projeto.descricao}</p>
            <a href="${projeto.link}" target="_blank" style="color: #fff; display: inline-block; margin-top: 15px; text-decoration: none; font-size: 0.8rem; border: 1px solid #00d2ff; padding: 5px 15px; border-radius: 20px;">Ver Repositório</a>
        </div>
    `;
    
    container.innerHTML += html;
});

// 
const canvas = document.getElementById('bits-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const drops = Array(Math.floor(canvas.width / 15)).fill(1);

function draw() {
    ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00d2ff";
    ctx.font = "15px monospace";
    drops.forEach((y, i) => {
        const text = Math.floor(Math.random() * 2);
        ctx.fillText(text, i * 15, y * 15);
        if (y * 15 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(draw, 50);

// ========== INTERAÇÕES JAVASCRIPT ==========
// Arquivo responsável pelas funcionalidades interativas da página Marflix

// Aguarda o carregamento completo do DOM antes de executar
document.addEventListener('DOMContentLoaded', () => {
  // Seleciona os cards de perfil (exceto o botão de criar perfil)
  const profiles = document.querySelectorAll('.profile:not(.create-profile)');
  const createControl = document.querySelector('.create-profile');

  function attachSplash(profile) {
    profile.addEventListener('click', (e) => {
      const splash = document.createElement('div');
      splash.className = 'splash-effect';

      const rect = profile.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      splash.style.left = `${x}px`;
      splash.style.top = `${y}px`;

      profile.appendChild(splash);

      setTimeout(() => {
        splash.remove();
      }, 800);
    });
  }

  // Adiciona efeito splash e botão de exclusão a cada perfil existente
  profiles.forEach(profile => {
    attachSplash(profile);
    addDeleteButton(profile);
  });

  // Lógica de criação de novo perfil
  const container = document.querySelector('.container');
  const profileImages = [
    'Perfil_1.jpg',
    'Perfil_2.jpg',
    'Perfil_3.jpg'
  ];
  const profileFolder = './assets/profiles';

  function criarNovoPerfil() {
    const profileName = prompt('Digite o nome do perfil:');
    if (!profileName) return;

    const cleanName = profileName.trim();
    if (!cleanName) return;

    let imageChoice = prompt(
      'Escolha uma imagem para o perfil (digite o número):\n' +
      profileImages.map((img, index) => `${index + 1}. ${img}`).join('\n') +
      '\n(pressione Enter para usar o padrão 1)'
    );

    if (!imageChoice) {
      imageChoice = '1';
    }

    let imageIndex = parseInt(imageChoice, 10) - 1;
    if (Number.isNaN(imageIndex) || imageIndex < 0 || imageIndex >= profileImages.length) {
      imageIndex = 0;
    }

    const imageName = profileImages[imageIndex];
    const imagePath = `${profileFolder}/${imageName}`;

    const novoPerfil = document.createElement('li');
    novoPerfil.className = 'profile';
    novoPerfil.innerHTML = `
      <figure>
        <img src="${imagePath}" alt="Foto do perfil de ${cleanName}">
        <figcaption>${cleanName}</figcaption>
      </figure>
    `;

    addDeleteButton(novoPerfil);

    // Insere antes do botão de criação para manter ordem visual intuitiva
    container.insertBefore(novoPerfil, createControl);

    // Anexa o efeito splash ao novo perfil
    attachSplash(novoPerfil);
  }

  function addDeleteButton(profile) {
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.setAttribute('aria-label', 'Excluir perfil');
    deleteButton.textContent = '×';

    deleteButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const profileName = profile.querySelector('figcaption')?.textContent || 'perfil';
      const confirmDelete = confirm(`Deseja excluir o perfil "${profileName}"?`);
      if (confirmDelete) {
        profile.remove();
      }
    });

    profile.appendChild(deleteButton);
  }

  if (createControl) {
    createControl.addEventListener('click', criarNovoPerfil);
    createControl.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        criarNovoPerfil();
      }
    });
  }
});

// ========== FUNCIONALIDADES ==========
// - Efeito de "respingo de água" ao clicar nos perfis
// - Posicionamento preciso do efeito no local do clique
// - Limpeza automática dos elementos após animação
// - Compatível com múltiplos perfis na página
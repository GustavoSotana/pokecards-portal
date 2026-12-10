async function carregarCardsPorTipo(tipo, idContainer) {
  const container = document.getElementById(idContainer);
  container.innerHTML = '<div class="loading">⏳ Invocando cartas elementais da PokéAPI...</div>';

  const baseUrl = 'https://pokeapi.co';
  const endpoint = '/api/v2/type/';

  try {
    const resTipo = await fetch(baseUrl + endpoint + tipo);
    if (!resTipo.ok) throw new Error(`Erro HTTP: ${resTipo.status}`);

    const dadosTipo = await resTipo.json();
    const seisPrimeiros = dadosTipo.pokemon.slice(0, 6);

    const promessas = seisPrimeiros.map(async (item) => {
      const resDetalhes = await fetch(item.pokemon.url);
      if (!resDetalhes.ok) throw new Error(`Falha ao carregar ${item.pokemon.name}`);
      return await resDetalhes.json();
    });

    const pokemons = await Promise.all(promessas);
    container.innerHTML = '';

    pokemons.forEach((p) => {
      const img =
        p.sprites.other['official-artwork'].front_default ||
        p.sprites.front_default ||
        '../img/logo.png';

      const altura = (p.height / 10).toFixed(1);
      const peso = (p.weight / 10).toFixed(1);

      const statHp = p.stats.find((s) => s.stat.name === 'hp');
      const hpValor = statHp ? statHp.base_stat : 50;
      const hpPercentual = Math.min((hpValor / 150) * 100, 100);

      const badges = p.types
        .map((t) => `<span class="badge ${t.type.name}">${t.type.name}</span>`)
        .join('');

      container.innerHTML += `
        <article class="tcg-card">
          <header class="card-header">
            <h3>#${p.id} ${p.name.toUpperCase()}</h3>
            <span class="card-hp">HP ${hpValor}</span>
          </header>
          <div class="card-img">
            <img src="${img}" alt="Ilustração oficial de ${p.name}" loading="lazy">
          </div>
          <div class="card-types">${badges}</div>
          <p class="card-info">
            <strong>Altura:</strong> ${altura} m &nbsp;|&nbsp; <strong>Peso:</strong> ${peso} kg
          </p>
          <div class="hp-bar-container" title="Pontos de Vida: ${hpValor}">
            <div class="hp-bar-fill" style="width: ${hpPercentual}%;"></div>
          </div>
        </article>
      `;
    });
  } catch (err) {
    console.error('Erro na integração PokéAPI:', err);
    container.innerHTML =
      '<div class="erro">⚠️ Falha ao conectar com os servidores da PokéAPI. Verifique sua conexão e tente novamente.</div>';
  }
}

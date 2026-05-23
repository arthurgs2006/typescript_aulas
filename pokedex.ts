
const pokemonName = process.argv[2] || 'pikachu';

if(!pokemonName) {
  console.error('Preciso que informe o nome do pokemon.');
  process.exit(1);
}

const fetchPokemon = async () => {

    try {

        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`
        );

        // Verifica se o Pokémon existe
        if (!response.ok) {
            console.log('❌ Pokémon não encontrado!');
            return;
        }

        // Converte resposta para JSON
        const data = await response.json();

        // Capitaliza nome
        const name =
            data.name.charAt(0).toUpperCase() +
            data.name.slice(1);

        // Converte tipos para string
        const types = data.types
            .map((typeInfo: any) => typeInfo.type.name)
            .join(', ');

        // Exibe dados
        console.log(`Nome: ${name}`);
        console.log(`Altura: ${data.height / 10} m`);
        console.log(`Peso: ${data.weight / 10} kg`);
        console.log(`Tipos: ${types}`);

        // Formato resumido pedido no exercício
        console.log(
            `${name} – ${data.height / 10} m – ${data.weight / 10} kg – ${types}`
        );

    } catch (error) {

        // Tratamento correto em TypeScript
        if (error instanceof Error) {
            console.error('⚠️ Erro:', error.message);
        } else {
            console.error('⚠️ Erro desconhecido.');
        }
    }
};

fetchPokemon();



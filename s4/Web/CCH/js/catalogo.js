// Dados simulados do catálogo: array de objetos.
// tipo: "jogos" | "animes" | "mangas" (define em qual carrossel da Home o item aparece)
const catalogo = [
    //  JOGOS 
    {
        id: "stardew-valley",
        tipo: "jogos",
        titulo: "Stardew Valley",
        categoria: "Jogo • Simulação / RPG",
        imagem: "https://www.quadrorama.com.br/wp-content/uploads/2024/05/66-2.png",
        descricao: "Você herdou a antiga fazenda do seu avô em Stardew Valley e precisa aprender a viver da terra e revitalizar a comunidade."
    },
    {
        id: "minecraft",
        tipo: "jogos",
        titulo: "Minecraft",
        categoria: "Jogo • Sandbox / Sobrevivência",
        imagem: "https://m.media-amazon.com/images/M/MV5BMjM4MzE0MGItY2U4OS00MTU5LTgwNWUtYzMxZjMzMTQ5Yjg1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        descricao: "Explore mundos infinitos e construa desde simples casas até grandiosos castelos neste jogo de blocos."
    },
    {
        id: "cyberpunk-2077",
        tipo: "jogos",
        titulo: "Cyberpunk 2077",
        categoria: "Jogo • RPG / Ação",
        imagem: "https://store-images.s-microsoft.com/image/apps.47379.63407868131364914.bcaa868c-407e-42c2-baeb-48a3c9f29b54.89bb995b-b066-4a53-9fe4-0260ce07e894",
        descricao: "Um RPG de ação e aventura em mundo aberto ambientado em Night City, uma megalópole obcecada por poder, glamour e modificações corporais."
    },
    {
        id: "fallout-4",
        tipo: "jogos",
        titulo: "Fallout 4",
        categoria: "Jogo • RPG / Pós-Apocalíptico",
        imagem: "https://m.media-amazon.com/images/I/81LVtnitzDL._AC_UF1000,1000_QL80_.jpg",
        descricao: "Como o único sobrevivente do Refúgio 111, você entra em um mundo destruído por uma guerra nuclear onde cada escolha pode ser a última."
    },
    {
        id: "peak",
        tipo: "jogos",
        titulo: "Peak",
        categoria: "Jogo • Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BY2NkZTAxNTQtNDg0YS00ZDdhLTk4OTgtZWQyMzJmODJlYmVkXkEyXkFqcGc@._V1_.jpg",
        descricao: "Uma aventura focada em exploração, superação e desafios em cenários marcantes."
    },
    {
        id: "the-legend-of-zelda-ocarina-of-time",
        tipo: "jogos",
        titulo: "The Legend of Zelda: Ocarina of Time",
        categoria: "Jogo • Aventura / RPG",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/8/8f/The_Legend_of_Zelda_Ocarina_of_Time.png/revision/latest?cb=20260908175834&path-prefix=pt-br",
        descricao: "Link embarca em uma jornada através do tempo em Hyrule para impedir que Ganondorf obtenha a Triforce e domine o reino."
    },
    {
        id: "animal-crossing-new-horizons",
        tipo: "jogos",
        titulo: "Animal Crossing: New Horizons",
        categoria: "Jogo • Simulação / Casual",
        imagem: "https://m.media-amazon.com/images/I/81KKBjilaGL.jpg",
        descricao: "Crie sua própria ilha paradisíaca do zero, faça amizade com moradores animais, decore espaços e curta o dia a dia no seu ritmo."
    },
    {
        id: "it-takes-two",
        tipo: "jogos",
        titulo: "It Takes Two",
        categoria: "Jogo • Aventura / Cooperativo",
        imagem: "https://m.media-amazon.com/images/M/MV5BM2YyMDg4YzctMWFlYy00YWNhLWFkNDQtOTZlZjBkMDU5YTdmXkEyXkFqcGc@._V1_.jpg",
        descricao: "Um casal à beira do divórcio é transformado em bonecos por magia e precisa trabalhar em equipe para encontrar o caminho de volta."
    },
    {
        id: "red-dead-redemption-2",
        tipo: "jogos",
        titulo: "Red Dead Redemption 2",
        categoria: "Jogo • Ação / Velho Oeste",
        imagem: "https://image.api.playstation.com/cdn/UP1004/CUSA03041_00/Hpl5MtwQgOVF9vJqlfui6SDB5Jl4oBSq.png",
        descricao: "Estados Unidos, 1899. Arthur Morgan e a gangue Van der Linde precisam fugir pelas terras selvagens no fim da era do Velho Oeste."
    },
    {
        id: "pokemon-scarlet",
        tipo: "jogos",
        titulo: "Pokémon Scarlet",
        categoria: "Jogo • RPG / Aventura",
        imagem: "https://ss.yourgamerprofile.com/game/covers/1e2f2b53-f3cd-4512-85ae-191a0a7d9cb0.webp",
        descricao: "Explore livremente a vasta região de Paldea em um mundo aberto repleto de Pokémon inéditos, ginásios e mistérios antigos."
    },
    {
        id: "webfishing",
        tipo: "jogos",
        titulo: "Webfishing",
        categoria: "Jogo • Casual / Multiplayer",
        imagem: "https://ss.yourgamerprofile.com/game/covers/54954bae-dd36-4b23-956a-7548d32bf351.webp",
        descricao: "Um jogo relaxante de pescaria online onde você pode conversar com amigos, colecionar espécies raras e personalizar seu personagem."
    },
    {
        id: "fortnite",
        tipo: "jogos",
        titulo: "Fortnite",
        categoria: "Jogo • Battle Royale / Ação",
        imagem: "https://ss.yourgamerprofile.com/game/covers/7e4c3370-935a-4aa5-bf32-8fcb0f897df6.webp",
        descricao: "Entre em batalhas frenéticas para ser o último sobrevivente, construa estruturas em tempo real e explore diversos modos criados pela comunidade."
    },

    //  ANIMES 
    {
        id: "naruto",
        tipo: "animes",
        titulo: "Naruto",
        categoria: "Anime • Shounen / Aventura",
        imagem: "https://i.pinimg.com/736x/8e/0c/a4/8e0ca411af3e62be7026cf797222c74d.jpg",
        descricao: "Naruto Uzumaki é um jovem ninja que busca reconhecimento e sonha em se tornar o Hokage, o líder de sua vila."
    },
    {
        id: "akira",
        tipo: "animes",
        titulo: "Akira",
        categoria: "Anime • Ficção Científica / Cyberpunk",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfi_J8gb7kdJqFwoO9gDp-kP6PhOMwnxkirD_Ef4tPi-HbU_2Lh2oL9yw&s=10",
        descricao: "Em Neo-Tóquio, em 2019, o líder de uma gangue de motoqueiros tenta salvar seu amigo de um projeto militar secreto."
    },
    {
        id: "saiki-kusuo",
        tipo: "animes",
        titulo: "Saiki Kusuo no Psi-nan",
        categoria: "Anime • Comédia / Sobrenatural",
        imagem: "https://m.media-amazon.com/images/M/MV5BMzJhYWEyMWUtZDYwNS00NTU4LTgwODItYjBlNzEwMTc5MTc2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        descricao: "Kusuo Saiki nasceu com todos os tipos de poderes psíquicos, mas tudo o que ele deseja é viver uma vida comum e tranquila."
    },
    {
        id: "cyberpunk-edgerunners",
        tipo: "animes",
        titulo: "Cyberpunk: Edgerunners",
        categoria: "Anime • Ficção Científica / Ação",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/6/68/Cyberpunk_mercenarios.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original",
        descricao: "Um garoto de rua tentando sobreviver em uma cidade do futuro obcecada por tecnologia e modificações corporais vira um mercenário edgerunner."
    },
    {
        id: "kamisama-kiss",
        tipo: "animes",
        titulo: "Kamisama Kiss",
        categoria: "Anime • Romance / Sobrenatural",
        imagem: "https://m.media-amazon.com/images/M/MV5BYjQ2NWQ0Y2UtYzU5Yi00ZjI2LWE2MDEtMjRhZDNlZWJhOWQ3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        descricao: "Após perder sua casa, Nanami Momozono acaba se tornando a nova deusa da terra de um santuário local ao lado de seu familiar raposa Tomoe."
    },
    {
        id: "spirited-away",
        tipo: "animes",
        titulo: "A Viagem de Chihiro",
        categoria: "Anime • Fantasia / Aventura",
        imagem: "https://m.media-amazon.com/images/M/MV5BYmZmMmM4OTYtMDkyNi00ZDI5LThiODItNzhlZGI3ZDJmZDZiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        descricao: "Durante a mudança para uma nova cidade, Chihiro entra em um mundo misterioso de espíritos onde precisa trabalhar para salvar seus pais."
    },
    {
        id: "a-voz-do-silencio",
        tipo: "animes",
        titulo: "A Voz do Silêncio",
        categoria: "Anime • Drama / Slice of Life",
        imagem: "https://static.wikia.nocookie.net/fandubpediabrasil/images/5/51/A_voz_do_Silecio_Poster_por_Snapper26.png/revision/latest?cb=20260302174049&path-prefix=pt-br",
        descricao: "Shoya Ishida busca redenção e tenta se reconectar com Shoko Nishimiya, uma garota com deficiência auditiva que ele maltratou na infância."
    },
    {
        id: "o-castelo-animado",
        tipo: "animes",
        titulo: "O Castelo Animado",
        categoria: "Anime • Fantasia / Romance",
        imagem: "https://static.wikia.nocookie.net/dublagem/images/1/1c/CasteloAnimado.jpg/revision/latest/scale-to-width-down/1200?cb=20241009213143&path-prefix=pt-br",
        descricao: "Enfeitiçada e transformada em uma idosa, a jovem Sophie busca abrigo no castelo ambulante do misterioso mago Howl."
    },
    {
        id: "neon-genesis-evangelion",
        tipo: "animes",
        titulo: "Neon Genesis Evangelion",
        categoria: "Anime • Mecha / Drama Psicológico",
        imagem: "https://sm.ign.com/ign_br/screenshot/default/mv5bmju0mzqwmmmtmwu3os00mdc0lwizotitzme1mjzlymexmgjixkeyxkfq_5wq9.jpg",
        descricao: "Em uma Tóquio futurista sob ataque de criaturas chamadas Anjos, adolescentes são convocados para pilotar robôs gigantes Evangelion."
    },
    {
        id: "my-hero-academia",
        tipo: "animes",
        titulo: "My Hero Academia",
        categoria: "Anime • Shounen / Super-heróis",
        imagem: "https://cdn.myanimelist.net/images/anime/10/78745.jpg",
        descricao: "Em um mundo onde quase todos possuem superpoderes, Izuku Midoriya nasce sem habilidades, mas herda o poder do maior herói de todos."
    },
    {
        id: "noragami",
        tipo: "animes",
        titulo: "Noragami",
        categoria: "Anime • Ação / Sobrenatural",
        imagem: "https://cdn.myanimelist.net/images/anime/1886/128266.jpg",
        descricao: "Yato é um deus menor sem templo próprio que realiza pequenos trabalhos por cinco ienes enquanto tenta conquistar seguidores e enfrentar espíritos corrompidos."
    },
    {
        id: "chainsaw-man",
        tipo: "animes",
        titulo: "Chainsaw Man",
        categoria: "Anime • Ação / Dark Fantasy",
        imagem: "https://i.pinimg.com/1200x/ac/03/2c/ac032ca1a5598e768bb0a5bfd0b62e0d.jpg",
        descricao: "Após fazer um pacto com seu demônio de estimação Pochita, Denji ganha a habilidade de transformar partes do corpo em motosserras e passa a caçar demônios."
    },
    {
        id: "daemons-of-the-shadow-realm",
        tipo: "animes",
        titulo: "Daemons of the Shadow Realm",
        categoria: "Anime • Fantasia / Aventura",
        imagem: "https://imgs.search.brave.com/ybQT2_zaTYb5qjfKUdoxqrYxNBtHW8P0kZqAgfRaaHU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hbmlt/ZWZsaXguY29tLmJy/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI2/LzA0L0RhZW1vbnMt/b2YtdGhlLVNoYWRv/dy1SZWFsbS1FcDEu/anBn",
        descricao: "Separados desde cedo, os gêmeos Yuru e Asa descobrem que comandam entidades sobrenaturais chamadas Daemons e enfrentam uma conspiração oculta."
    },

    //  MANGÁS 
    {
        id: "dragon-ball",
        tipo: "mangas",
        titulo: "Dragon Ball",
        categoria: "Mangá • Shounen / Aventura",
        imagem: "https://m.media-amazon.com/images/I/71IIA44vw1L._AC_UF1000,1000_QL80_.jpg",
        descricao: "Acompanhe Son Goku desde a infância em busca das sete Esferas do Dragão e enfrentando rivais cada vez mais poderosos."
    },
    {
        id: "jujutsu-kaisen",
        tipo: "mangas",
        titulo: "Jujutsu Kaisen",
        categoria: "Mangá • Shounen / Sobrenatural",
        imagem: "https://d14d9vp3wdof84.cloudfront.net/image/589816272436/image_admek1bo790f789gq0rcl1b13k/-S897-f.webp",
        descricao: "Yuji Itadori entra para o mundo das maldições e dos feiticeiros jujutsu após se tornar hospedeiro de uma antiga entidade."
    },
    {
        id: "demon-slayer",
        tipo: "mangas",
        titulo: "Demon Slayer",
        categoria: "Mangá • Shounen / Ação",
        imagem: "https://m.media-amazon.com/images/I/81ZNkhqRvVL.jpg",
        descricao: "Tanjiro Kamado se junta ao Corpo de Caçadores de Demônios em busca de uma cura para sua irmã Nezuko, transformada em oni."
    },
    {
        id: "one-piece",
        tipo: "mangas",
        titulo: "One Piece",
        categoria: "Mangá • Shounen / Aventura",
        imagem: "https://m.media-amazon.com/images/I/716EGgqzyOL.jpg",
        descricao: "Monkey D. Luffy e sua tripulação navegam pela Grand Line em busca do tesouro lendário One Piece para que ele se torne o Rei dos Piratas."
    },
    {
        id: "naruto-shippuden",
        tipo: "mangas",
        titulo: "Naruto Shippuden",
        categoria: "Mangá • Shounen / Ação",
        imagem: "https://m.media-amazon.com/images/I/81pb6AXtGaL._AC_UF894,1000_QL80_.jpg",
        descricao: "Após anos de treinamento, Naruto retorna à Vila da Folha mais forte enquanto a organização Akatsuki ameaça o mundo ninja."
    },
    {
        id: "tokyo-ghoul",
        tipo: "mangas",
        titulo: "Tokyo Ghoul",
        categoria: "Mangá • Dark Fantasy / Suspense",
        imagem: "https://d14d9vp3wdof84.cloudfront.net/image/589816272436/image_3gs3o7lhgp47l8hge2nh0ptt6p/-S897-f.webp",
        descricao: "Ken Kaneki sobrevive a um encontro mortal com um ghoul e passa a viver dividido entre o mundo dos humanos e o das criaturas que se alimentam deles."
    },
    {
        id: "attack-on-titan",
        tipo: "mangas",
        titulo: "Attack on Titan",
        categoria: "Mangá • Ação / Drama",
        imagem: "https://m.media-amazon.com/images/I/81qPzeEO5IL.jpg",
        descricao: "Em um mundo onde a humanidade vive cercada por muralhas para se proteger de titãs, Eren Yeager e seus amigos lutam pela sobrevivência."
    },
    {
        id: "the-promised-neverland",
        tipo: "mangas",
        titulo: "The Promised Neverland",
        categoria: "Mangá • Suspense / Fantasia Sombria",
        imagem: "https://m.media-amazon.com/images/I/91aGIfy7M+L.jpg",
        descricao: "Crianças de um orfanato aparentemente perfeito descobrem um segredo sombrio sobre o lugar e planejam uma fuga impossível."
    },
    {
        id: "solo-leveling",
        tipo: "mangas",
        titulo: "Solo Leveling",
        categoria: "Manhwa • Ação / Fantasia",
        imagem: "https://cdn.myanimelist.net/images/manga/3/222295.jpg",
        descricao: "Conhecido como o caçador mais fraco da humanidade, Sung Jin-Woo ganha um sistema misterioso que permite que apenas ele suba de nível sem limites."
    },
    {
        id: "bersek",
        tipo: "mangas",
        titulo: "Berserk",
        categoria: "Mangá • Dark Fantasy / Seinen",
        imagem: "https://cdn.myanimelist.net/images/manga/1/157897.jpg",
        descricao: "Guts, um mercenário solitário marcado para o sacrifício, atravessa um mundo medieval sombrio e brutal em busca de vingança."
    },
    {
        id: "hunter-x-hunter",
        tipo: "mangas",
        titulo: "Hunter x Hunter",
        categoria: "Mangá • Shounen / Aventura",
        imagem: "https://cdn.myanimelist.net/images/manga/2/253119.jpg",
        descricao: "Gon Freecss parte em uma jornada para se tornar um Hunter licenciado e encontrar seu pai desaparecido ao lado de novos amigos."
    }
];

function obterClasseTag(indice, parte) {
    const limpa = parte.trim().toLowerCase();
    if (
        indice === 0 &&
        (limpa.includes("jogo") || limpa.includes("anime") || limpa.includes("mangá") || limpa.includes("manga") || limpa.includes("manhwa"))
    ) {
        return "tag-roxo";
    }

    const cores = ["tag-azul", "tag-verde", "tag-salmao"];
    return cores[(indice + cores.length - 1) % cores.length];
}

function renderizarTagsCategoria(textoCategoria) {
    if (!textoCategoria) return "";

    const partes = textoCategoria
        .split(/[•/]/)
        .map(function (item) {
            return item.trim();
        })
        .filter(Boolean);

    return partes
        .map(function (parte, idx) {
            const classeCor = obterClasseTag(idx, parte);
            return '<span class="badge rounded-pill ' + classeCor + '">' + parte + "</span>";
        })
        .join(" ");
}

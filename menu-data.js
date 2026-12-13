// Itens e preços publicados no cardápio do Boteco Caju Limão (Hubt), consultado em 08/12/2026.
// Valores em reais. Preços sem variação usam label vazio.
// Fotos WebP do cardápio publicado. featured indica os itens exibidos na galeria da categoria.
const botecoMenu = [
  {
    id: "petiscos",
    name: "Petiscos",
    sections: [
      {
        title: "Petiscos individuais",
        items: [
          {"name": "Casquinha de Bacalhau · 1 un", "description": "Bacalhau gratinado com parmesão, Catupiry, azeitonas Kalamata, pimentão e ervas.", "prices": [{"label": "", "amount": 59.9}], "photo": "assets/menu/1523222.webp"},
          {"name": "Coxa Creme de Camarão · 1 un", "description": "Coxinha crocante recheada com camarão e Catupiry.", "prices": [{"label": "", "amount": 24.9}], "photo": "assets/menu/1523223.webp"},
          {"name": "Disco de Carne · 1 un", "description": "Petisco crocante de carne servido com aioli.", "prices": [{"label": "", "amount": 16.9}], "photo": "assets/menu/1523224.webp"},
          {"name": "Risole de Rabada · 1 un", "description": "Massa crocante recheada de ragu de rabada, com aioli.", "prices": [{"label": "", "amount": 17.9}], "photo": "assets/menu/1523225.webp", "featured": true},
          {"name": "Coxa Creme de Frango · 1 un", "description": "Coxinha crocante de frango temperado e creme de milho.", "prices": [{"label": "", "amount": 17.9}], "photo": "assets/menu/1523226.webp"},
          {"name": "Caldinho de Feijão · 1 un", "description": "Feijão preto batido com calabresa, bacon e cebolinha. Vem com torresmo e limão-galego.", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1523227.webp"},
          {"name": "Caldinho de Bobó · 1 un", "description": "Bobó de camarão servido como caldo, com limão-galego.", "prices": [{"label": "", "amount": 24.9}], "photo": "assets/menu/1523228.webp"},
          {"name": "Tiradito de Polvo com Camarão · 2 un", "description": "Polvo, camarão e bacon na brasa, com homus, barbecue de cajuína, azeite de manjericão e óleo de pimenta.", "prices": [{"label": "", "amount": 69.9}], "photo": "assets/menu/1523229.webp"},
          {"name": "Ancho Braseado", "description": "Ancho fatiado na brasa (200 g), com vinagrete, farofa de cebola e molho demi-glace.", "prices": [{"label": "", "amount": 54.9}], "photo": "assets/menu/1523230.webp"},
          {"name": "Baby Beef Black Angus Braseado", "description": "Bombom Black Angus (200 g) com vinagrete, farofa de cebola e molho demi-glace.", "prices": [{"label": "", "amount": 64.9}], "photo": "assets/menu/1523231.webp"},
        ],
      },
      {
        title: "Petiscos para dividir",
        items: [
          {"name": "Tempurá de Polvo", "description": "Polvo em massa crocante com maionese da casa, barbecue de cajuína e cebolinha.", "prices": [{"label": "", "amount": 79.9}], "photo": "assets/menu/1600066.webp", "featured": true, "preview": "assets/menu/destaques/1600066.webp"},
          {"name": "Rosbife Tonnato", "description": "Rosbife (150 g) com focaccia, molho tonnato, molho rôti, azeite de ervas, conserva de mostarda e pesto de caju.", "prices": [{"label": "", "amount": 79.9}], "photo": "assets/menu/1523232.webp"},
          {"name": "Barriga à pururuca", "description": "Barriga de porco crocante (200 g) servida com limão.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523233.webp"},
          {"name": "Dumpling de Porco · 5 un", "description": "Guiozas grelhados de porco com ponzu de caju, azeite de ervas e óleo de pimenta suave.", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1523234.webp"},
          {"name": "Corn & Bacon", "description": "Milho ao barbecue de cajuína, bacon caramelizado com pimenta e parmesão.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523235.webp"},
          {"name": "Pipoca de Coração", "description": "Coração de frango frito em tempurá com tarê e cebolinha.", "prices": [{"label": "", "amount": 42.9}], "photo": "assets/menu/1523236.webp"},
          {"name": "Baby Beef Black Angus ao Dijon", "description": "Bombom Black Angus na brasa (200 g), com fritas, molho Dijon e pão de sal.", "prices": [{"label": "", "amount": 94.9}], "photo": "assets/menu/1523237.webp"},
          {"name": "Frango à passarinho", "description": "Frango (800 g) com alho frito, limão-galego e barbecue de cajuína.", "prices": [{"label": "", "amount": 67.9}], "photo": "assets/menu/1523238.webp"},
          {"name": "Tulipa de Frango · 10 un", "description": "Frango servido com barbecue de cajuína e farofa de pão de queijo.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523239.webp"},
          {"name": "Pastelzinho de Queijo · 6 un", "description": "Muçarela, requeijão e alho confitado, com geleia de pimenta de caju.", "prices": [{"label": "Mix de Queijo", "amount": 39.9}, {"label": "Misto · Carne e Queijo", "amount": 42.9}], "photo": "assets/menu/1523240.webp"},
          {"name": "Pastelzinho de Carne · 6 un", "description": "Carne moída, ovo, azeitona e vinagrete no recheio.", "prices": [{"label": "Carne", "amount": 42.9}, {"label": "Misto · Carne e Queijo", "amount": 42.9}], "photo": "assets/menu/1523241.webp"},
          {"name": "Pastelzinho de Camarão · 6 un", "description": "Camarão, bobó e Catupiry no recheio, com salsa roja levemente picante.", "prices": [{"label": "Bobó de Camarão", "amount": 47.9}], "photo": "assets/menu/1523242.webp"},
          {"name": "Moela na Cerveja", "description": "Moela de frango cozida em cerveja preta, servida com pão de sal.", "prices": [{"label": "", "amount": 44.9}], "photo": "assets/menu/1523243.webp"},
          {"name": "Batatinha com Aioli", "description": "Fritas com lemon pepper e aioli.", "prices": [{"label": "", "amount": 47.9}], "photo": "assets/menu/1523244.webp"},
          {"name": "Carpaccio de Polvo", "description": "Fatias finas de polvo com homus, azeite verde, óleo de pimenta, flor de sal e brotos.", "prices": [{"label": "", "amount": 89.9}], "photo": "assets/menu/1523245.webp"},
          {"name": "Linguicinha de Pernil", "description": "Linguiça de pernil na brasa (200 g), com pão de sal, vinagrete e farofa.", "prices": [{"label": "", "amount": 49.9}], "photo": "assets/menu/1523246.webp"},
          {"name": "Bolinho de Bacalhau · 8 un", "description": "Bolinhos crocantes de bacalhau preparado no azeite português.", "prices": [{"label": "", "amount": 59.9}], "photo": "assets/menu/1523247.webp"},
          {"name": "Fígado com Jiló Crocante", "description": "Fígado acebolado com jiló empanado (300 g).", "prices": [{"label": "", "amount": 47.9}], "photo": "assets/menu/1523251.webp"},
          {"name": "Bolinho de Carne Cremoso · 6 un", "description": "Bolinhos de carne de sol desfiada e requeijão com aioli.", "prices": [{"label": "", "amount": 47.9}], "photo": "assets/menu/1523248.webp"},
          {"name": "Fish and Chips", "description": "Tilápia empanada e fritas (500 g), com limão e molho tártaro.", "prices": [{"label": "", "amount": 79.9}], "photo": "assets/menu/1523249.webp"},
          {"name": "Gambas e Pulpo ao Alho", "description": "Camarões e polvo salteados com alho e salsa, acompanhados de focaccia da casa.", "prices": [{"label": "", "amount": 129.9}], "photo": "assets/menu/1523250.webp"},
        ],
      },
      {
        title: "Petiscos da brasa",
        note: "Serve de 2 a 3 pessoas.",
        items: [
          {"name": "Picanha Fatiada", "description": "Picanha na brasa (400 g), com farofa de cebola, vinagrete e pão de sal.", "prices": [{"label": "", "amount": 164.9}], "photo": "assets/menu/1523252.webp"},
          {"name": "Baby Beef Black Angus com Fritas", "description": "Baby beef na brasa (400 g) com fritas, farofa de cebola e molho gorgonzola.", "prices": [{"label": "", "amount": 154.9}], "photo": "assets/menu/1523253.webp"},
          {"name": "Chorizo Black Angus com Fritas", "description": "Chorizo na brasa (400 g), com fritas, vinagrete e farofa de cebola.", "prices": [{"label": "", "amount": 159.9}], "photo": "assets/menu/1523254.webp"},
          {"name": "Ancho com Dijon e Farofinha", "description": "Ancho na brasa (400 g), com fritas, farofa de cebola e molho Dijon.", "prices": [{"label": "", "amount": 124.9}], "photo": "assets/menu/1523255.webp"},
          {"name": "Carne de Sol com Mandioca", "description": "Carne de sol na brasa, servida com mandioca, farofa de cebola e vinagrete.", "prices": [{"label": "", "amount": 114.9}], "photo": "assets/menu/1523256.webp", "featured": true},
        ],
      },
      {
        title: "Sandubas",
        items: [
          {"name": "Sanduba de Filé Mignon", "description": "Baguete de filé mignon na brasa com vinagrete, aioli e creme de queijo.", "prices": [{"label": "", "amount": 59.9}], "photo": "assets/menu/1523257.webp"},
          {"name": "Sanduba de Coração", "description": "Baguete de coração de frango marinado em ervas, com aioli e gorgonzola.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523258.webp"},
          {"name": "Sanduba de Linguiça", "description": "Baguete de linguiça toscana na brasa, com Dijon, aioli, creme de queijo e vinagrete.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523259.webp"},
        ],
      },
      {
        title: "Saladas",
        note: "Porções individuais.",
        items: [
          {"name": "Salada de Rosbife de Filé Mignon", "description": "Rosbife de filé mignon (150 g), alfaces americana e frisée, pesto e compota de caju.", "prices": [{"label": "", "amount": 89.9}], "photo": "assets/menu/1523260.webp"},
          {"name": "Salada Caesar", "description": "Sobrecoxa na brasa (200 g) com alfaces americana e frisée, bacon crocante, parmesão e molho Caesar.", "prices": [{"label": "", "amount": 49.9}], "photo": "assets/menu/1523261.webp"},
          {"name": "Salada Julienne", "description": "Alface, cenoura, tomate, cebola roxa, palmito, parmesão, batata palha e molho julienne.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523262.webp"},
        ],
      },
    ],
  },
  {
    id: "pratos",
    name: "Pratos",
    sections: [
      {
        title: "Executivos",
        note: "De segunda a sexta, das 11h30 às 18h, exceto feriados e datas comemorativas. Escolha três acompanhamentos: arroz branco, com brócolis ou biro-biro, feijão preto, farofa de ovos, fritas, batata portuguesa, purê com mostarda, maionese de batata, mandioca cozida, legumes, salada julienne, vinagrete ou ovo frito.",
        items: [
          {"name": "Baby Beef Black Angus", "description": "Bombom Black Angus na brasa (200 g).", "prices": [{"label": "", "amount": 69.9}], "photo": "assets/menu/1523263.webp"},
          {"name": "Chorizo Black Angus", "description": "Chorizo Black Angus na brasa (200 g).", "prices": [{"label": "", "amount": 74.9}], "photo": "assets/menu/1523264.webp"},
          {"name": "Bife Ancho", "description": "Ancho na brasa (200 g).", "prices": [{"label": "", "amount": 59.9}], "photo": "assets/menu/1523265.webp"},
          {"name": "Filé à parmegiana", "description": "Filé mignon empanado e gratinado (200 g) com molho de tomate e creme de queijo.", "prices": [{"label": "", "amount": 69.9}], "photo": "assets/menu/1523266.webp"},
          {"name": "Sobrecoxa Desossada", "description": "Sobrecoxa na brasa (200 g) com manteiga de ervas.", "prices": [{"label": "", "amount": 52.9}], "photo": "assets/menu/1523267.webp"},
          {"name": "Peixe do Dia", "description": "Peixe grelhado com ervas (180 g).", "prices": [{"label": "", "amount": 62.9}], "photo": "assets/menu/1523268.webp"},
        ],
      },
      {
        title: "Sugestão do Caju",
        note: "Preços válidos para entrada ou sobremesa na compra de um executivo.",
        items: [
          {"name": "Disco de Carne", "description": "Petisco crocante de carne servido com aioli.", "prices": [{"label": "", "amount": 12.9}], "photo": "assets/menu/1523269.webp"},
          {"name": "Brigadeiro", "prices": [{"label": "", "amount": 9.9}], "photo": "assets/menu/1523270.webp"},
        ],
      },
      {
        title: "Pratos individuais",
        items: [
          {"name": "Arroz de Polvo e Camarões", "description": "Arroz caldoso com polvo, camarões, caldo de peixe, tomate e pimentão.", "prices": [{"label": "", "amount": 99.9}], "photo": "assets/menu/1523271.webp", "featured": true},
          {"name": "Picadinho de Filé Mignon", "description": "Filé mignon picado (200 g) ao molho da casa, com arroz, ovo, banana frita, fritas e farofa de cebola.", "prices": [{"label": "", "amount": 89.9}], "photo": "assets/menu/1523272.webp"},
          {"name": "Filé Gorgonzola", "description": "Medalhões de filé mignon (200 g) ao gorgonzola, com batata portuguesa e arroz com brócolis.", "prices": [{"label": "", "amount": 89.9}], "photo": "assets/menu/1523273.webp"},
          {"name": "Filé Dijon", "description": "Medalhões de filé mignon (200 g) ao Dijon, com batata portuguesa e arroz com brócolis.", "prices": [{"label": "", "amount": 89.9}], "photo": "assets/menu/1523274.webp"},
          {"name": "Bife a Cavalo", "description": "Baby beef Black Angus na brasa (200 g), arroz branco, feijão preto, ovo frito, fritas e farofa de ovos.", "prices": [{"label": "", "amount": 79.9}], "photo": "assets/menu/1523275.webp"},
          {"name": "Filé Mignon à Parmegiana", "description": "Filé mignon (200 g) com crosta de panko, molho de tomate e manjericão, creme de queijo, arroz e fritas.", "prices": [{"label": "", "amount": 79.9}], "photo": "assets/menu/1523276.webp", "featured": true},
          {"name": "Arroz de Cupim", "description": "Arroz caldoso de cupim com pimentão, especiarias, ovo frito e cebola crocante.", "prices": [{"label": "", "amount": 74.9}], "photo": "assets/menu/1523277.webp"},
          {"name": "Pescado com Ervas", "description": "Peixe grelhado com ervas, purê de batata com Dijon e legumes no azeite de alho.", "prices": [{"label": "", "amount": 74.9}], "photo": "assets/menu/1523278.webp"},
          {"name": "Rigatoni de Linguicinha com Burrata", "description": "Massa com ragu de linguiça, burrata e azeite de manjericão.", "prices": [{"label": "", "amount": 74.9}], "photo": "assets/menu/1523279.webp"},
          {"name": "Sobrecoxa na Brasa", "description": "Sobrecoxa assada com arroz com brócolis, maionese de batata, farofa de cebola e milho ao barbecue de cajuína com parmesão.", "prices": [{"label": "", "amount": 64.9}], "photo": "assets/menu/1523280.webp"},
          {"name": "Filezinho Kids", "description": "Filé em cubos (100 g), com arroz, feijão e fritas.", "prices": [{"label": "", "amount": 49.9}], "photo": "assets/menu/1523281.webp"},
        ],
      },
      {
        title: "Pratos para dois",
        items: [
          {"name": "Chorizo Biro Biro", "description": "Chorizo Black Angus na brasa com arroz biro-biro, salada julienne, fritas e farofa de cebola.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 194.9}], "photo": "assets/menu/1523282.webp"},
          {"name": "Picanha Braseiro", "description": "Picanha na brasa com arroz com brócolis, farofa de ovos, vinagrete e batata portuguesa.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 179.9}], "photo": "assets/menu/1523283.webp"},
          {"name": "Bife Ancho da Brasa", "description": "Ancho na brasa com arroz com brócolis, vinagrete, fritas e farofa de ovos.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 149.9}], "photo": "assets/menu/1523284.webp"},
          {"name": "Filé Gorgonzola", "description": "Medalhões de filé mignon ao gorgonzola, com batata portuguesa e arroz com brócolis.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 174.9}], "photo": "assets/menu/1523285.webp"},
          {"name": "Filé Dijon", "description": "Medalhões de filé mignon ao Dijon, com batata portuguesa e arroz com brócolis.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 174.9}], "photo": "assets/menu/1523286.webp"},
          {"name": "Picadinho de Filé Mignon", "description": "Filé mignon picado ao molho da casa, com arroz, ovo, banana frita, fritas e farofa de cebola.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 174.9}], "photo": "assets/menu/1523287.webp"},
          {"name": "Arroz de Polvo com Camarões", "description": "Arroz caldoso com polvo, camarões, caldo de peixe, tomate e pimentão.", "prices": [{"label": "2 Pessoas", "amount": 194.9}], "photo": "assets/menu/1523288.webp"},
          {"name": "Arroz de Cupim", "description": "Arroz caldoso de cupim com pimentão, especiarias, ovo frito e cebola crocante.", "prices": [{"label": "2 Pessoas", "amount": 144.9}], "photo": "assets/menu/1523289.webp"},
          {"name": "Bife a Cavalo", "description": "Baby beef Black Angus na brasa, arroz branco, feijão preto, ovo frito, fritas e farofa de ovos.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 154.9}], "photo": "assets/menu/1523290.webp"},
          {"name": "Filé Mignon à Parmegiana", "description": "Filé mignon com crosta de panko, molho de tomate e manjericão, creme de queijo, arroz e fritas.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 154.9}], "photo": "assets/menu/1523291.webp"},
          {"name": "Sobrecoxa na Brasa", "description": "Sobrecoxa assada com arroz com brócolis, maionese de batata, farofa de cebola, milho ao barbecue de cajuína, bacon caramelizado e parmesão.", "prices": [{"label": "2 Pessoas (400 g)", "amount": 124.9}], "photo": "assets/menu/1523292.webp"},
        ],
      },
      {
        title: "FeijuCaju",
        note: "Sexta, sábado e domingo, das 11h30 às 18h. Crianças até 5 anos têm gratuidade e, de 6 a 12 anos, pagam meia.",
        items: [
          {"name": "Feijoada à Vontade", "description": "Feijoada magra, com charque e paio, ou completa, com charque, calabresa, costelinha, pé e rabo de porco e paio. Acompanha caldinho, torresmo, arroz, farofa, couve e laranja.", "prices": [{"label": "Por pessoa", "amount": 67.9}], "photo": "assets/menu/1523294.webp", "featured": true},
        ],
      },
    ],
  },
  {
    id: "sobremesas",
    name: "Sobremesas",
    sections: [
      {
        title: "Doces",
        items: [
          {"name": "Bolo de Coco Gelado", "description": "Bolo de coco com recheio de abacaxi em calda.", "prices": [{"label": "", "amount": 24.9}], "photo": "assets/menu/1523295.webp", "featured": true},
          {"name": "Pudim de Doce de Leite", "description": "Pudim de doce de leite argentino com flor de sal.", "prices": [{"label": "", "amount": 22.9}], "photo": "assets/menu/1523296.webp", "featured": true},
          {"name": "Brigadeiro", "prices": [{"label": "", "amount": 14.9}], "photo": "assets/menu/1523297.webp"},
          {"name": "Bolo de Chocolate", "description": "Bolo com brigadeiro, creme inglês de baunilha e castanha de caju.", "prices": [{"label": "", "amount": 29.9}], "photo": "assets/menu/1523298.webp", "featured": true},
        ],
      },
    ],
  },
  {
    id: "sem-alcool",
    name: "Sem álcool",
    sections: [
      {
        title: "Águas, refris e energéticos",
        items: [
          {"name": "Água com e sem Gás", "prices": [{"label": "", "amount": 9.9}], "photo": "assets/menu/1523299.webp"},
          {"name": "Refrigerantes", "description": "Guaraná, guaraná zero, Pepsi, Pepsi Black, tônica e H2OH!", "prices": [{"label": "Refrigerantes", "amount": 10.9}, {"label": "H2OH!", "amount": 12.9}], "photo": "assets/menu/1523300.webp"},
          {"name": "Café Nespresso", "prices": [{"label": "", "amount": 9.9}], "photo": "assets/menu/1523301.webp"},
          {"name": "Soda Italiana", "description": "Sabores de maçã verde ou frutas vermelhas.", "prices": [{"label": "", "amount": 17.9}], "photo": "assets/menu/1523302.webp"},
          {"name": "Red Bull", "description": "Energy Drink, Sugarfree, Tropical ou Melancia.", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1523303.webp"},
        ],
      },
      {
        title: "Sucos do Caju",
        items: [
          {"name": "Caju, Limão e Hortelã", "prices": [{"label": "", "amount": 14.9}], "photo": "assets/menu/1523304.webp"},
          {"name": "Caju, Limão e Gengibre", "prices": [{"label": "", "amount": 14.9}], "photo": "assets/menu/1523305.webp"},
          {"name": "Caju, Limão, Pepino e Manjericão", "prices": [{"label": "", "amount": 14.9}], "photo": "assets/menu/1523306.webp"},
          {"name": "Suco Natural", "description": "Laranja, limão, abacaxi, maracujá ou morango.", "prices": [{"label": "", "amount": 14.9}], "photo": "assets/menu/1523307.webp"},
        ],
      },
      {
        title: "Drinks zero álcool",
        items: [
          {"name": "Aperol Spritz Zero Álcool", "description": "Aperol sem álcool, tônica zero e xarope de laranja.", "prices": [{"label": "", "amount": 29.9}], "photo": "assets/menu/1523308.webp"},
          {"name": "Caju Fizz", "description": "Caju, limão, água de coco, xarope e espuma de gengibre.", "prices": [{"label": "Grande", "amount": 27.9}], "photo": "assets/menu/1523309.webp", "featured": true},
          {"name": "GT Zero Álcool", "description": "Gordon’s sem álcool e tônica zero.", "prices": [{"label": "", "amount": 27.9}], "photo": "assets/menu/1523310.webp"},
          {"name": "Mojito de Caju", "description": "Caju, hortelã, limão, açúcar e água com gás.", "prices": [{"label": "Grande", "amount": 24.9}], "photo": "assets/menu/1523311.webp", "featured": true},
          {"name": "Limonada de Caju", "description": "Caju, limão, açúcar e água com gás.", "prices": [{"label": "Grande", "amount": 24.9}], "photo": "assets/menu/1523312.webp"},
          {"name": "Jardim Secreto", "description": "Morango, amora, manjericão, soda e xarope de frutas vermelhas com cardamomo.", "prices": [{"label": "Grande", "amount": 24.9}], "photo": "assets/menu/1523313.webp", "featured": true},
          {"name": "Brise Tropical", "description": "Maracujá, frutas vermelhas, H2OH!, xarope de coco e alecrim.", "prices": [{"label": "Grande", "amount": 27.9}], "photo": "assets/menu/1523314.webp"},
          {"name": "Cozumel Corona Zero Álcool", "description": "Corona sem álcool com limão, sal e gelo.", "prices": [{"label": "", "amount": 22.9}], "photo": "assets/menu/1523315.webp"},
        ],
      },
    ],
  },
  {
    id: "happy-hour",
    name: "Happy hour",
    sections: [
      {
        title: "Happy hour",
        note: "Todos os dias, das 15h às 20h.",
        items: [
          {"name": "Chopp Brahma 300 ml · Tulipa", "prices": [{"label": "", "amount": 9.9}], "photo": "assets/menu/1523316.webp", "featured": true},
          {"name": "Chopp Brahma 300 ml · Caneca", "prices": [{"label": "", "amount": 9.9}], "photo": "assets/menu/1523317.webp"},
          {"name": "Chopp Brahma Black 300 ml · Tulipa", "prices": [{"label": "", "amount": 9.9}], "photo": "assets/menu/1523318.webp"},
          {"name": "Moscow Mule", "description": "Vodka Smirnoff, limão-taiti, xarope e espuma de gengibre com hortelã.", "prices": [{"label": "", "amount": 24.9}], "photo": "assets/menu/1523319.webp", "featured": true},
          {"name": "Caipis (frutas da Estação)", "description": "Cachaça ou Vodka Smirnoff com limão, morango, abacaxi ou maracujá.", "prices": [{"label": "", "amount": 24.9}], "photo": "assets/menu/1523320.webp"},
        ],
      },
      {
        title: "Happy hour zero álcool",
        note: "Todos os dias, das 15h às 20h.",
        items: [
          {"name": "Cozumel Corona Zero Álcool", "description": "Corona sem álcool com limão, sal e gelo.", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1523321.webp"},
          {"name": "Mojito de Caju", "description": "Caju, hortelã, limão, açúcar e água com gás.", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1523322.webp", "featured": true},
          {"name": "Jardim Secreto", "description": "Morango, amora, manjericão, soda e xarope de frutas vermelhas com cardamomo.", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1523323.webp"},
        ],
      },
    ],
  },
  {
    id: "cervejas",
    name: "Cervejas e chopp",
    sections: [
      {
        title: "Chopp",
        items: [
          {"name": "Chopp na Tulipa · Brahma 300 ml", "prices": [{"label": "", "amount": 13.9}], "photo": "assets/menu/1523324.webp", "featured": true},
          {"name": "Chopp Brahma 300 ml · Caneca", "prices": [{"label": "", "amount": 13.9}], "photo": "assets/menu/1523325.webp"},
          {"name": "Chopp Brahma Black 300 ml · Tulipa", "prices": [{"label": "", "amount": 13.9}], "photo": "assets/menu/1523326.webp"},
        ],
      },
      {
        title: "Cervejas",
        items: [
          {"name": "Corona Extra 600 ml", "prices": [{"label": "", "amount": 23.9}], "photo": "assets/menu/1523330.webp"},
          {"name": "Stella Pure Gold 600 ml · 34 kcal/100 ml", "prices": [{"label": "", "amount": 23.9}], "photo": "assets/menu/1523331.webp"},
          {"name": "Original 600 ml", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1523327.webp"},
          {"name": "Spaten 600 ml", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1523328.webp"},
          {"name": "Stella Artois 600 ml", "prices": [{"label": "", "amount": 20.9}], "photo": "assets/menu/1523329.webp", "featured": true},
        ],
      },
      {
        title: "Long necks",
        items: [
          {"name": "Corona 330 ml", "prices": [{"label": "", "amount": 15.9}], "photo": "assets/menu/1523335.webp", "featured": true},
          {"name": "Stella Pure Gold 330 ml · 34 kcal/100 ml", "prices": [{"label": "", "amount": 14.9}], "photo": "assets/menu/1523333.webp"},
          {"name": "Michelob Ultra 330 ml · 74 kcal", "prices": [{"label": "", "amount": 15.9}], "photo": "assets/menu/1523332.webp"},
          {"name": "Spaten 330 ml", "prices": [{"label": "", "amount": 12.9}], "photo": "assets/menu/1523336.webp"},
          {"name": "Stella Artois 330 ml", "prices": [{"label": "", "amount": 13.9}], "photo": "assets/menu/1523334.webp"},
          {"name": "Corona Cero 330 ml · 56 kcal", "description": "Cerveja sem álcool.", "prices": [{"label": "", "amount": 15.9}], "photo": "assets/menu/1523337.webp"},
        ],
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks e doses",
    sections: [
      {
        title: "Queridinhos do Caju",
        items: [
          {"name": "Caju Amigo", "description": "Vodka Smirnoff, caju fresco, em compota e desidratado, limão e açúcar.", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1523340.webp", "featured": true},
          {"name": "Cajuzinho", "description": "Vodka Smirnoff, caju, limão, melaço, noz-moscada e água com gás.", "prices": [{"label": "", "amount": 32.9}], "photo": "assets/menu/1523341.webp"},
          {"name": "Cerrado Sour", "description": "Bourbon, maracujá com canela, limão e xarope de caju com noz-moscada.", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1523339.webp"},
          {"name": "Cajueiro", "description": "Licor de cajá, espumante brut e xarope de caju com noz-moscada.", "prices": [{"label": "", "amount": 32.9}], "photo": "assets/menu/1523342.webp"},
          {"name": "Sertão", "description": "Vodka Smirnoff, coco, maracujá, xarope de caju com noz-moscada e pimenta-rosa.", "prices": [{"label": "", "amount": 32.9}], "photo": "assets/menu/1523343.webp"},
          {"name": "Caju Limão Mule", "description": "Gin Gordon’s com infusão de caju, morango, limão, hortelã e espuma de coco.", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1523344.webp", "featured": true},
        ],
      },
      {
        title: "Caipis",
        items: [
          {"name": "Caipi Caju Limão", "description": "Caju, limão, melaço de cana e limão desidratado.", "prices": [{"label": "Cachaça", "amount": 29.9}, {"label": "Vodka Smirnoff", "amount": 32.9}, {"label": "Gin Gordon's", "amount": 34.9}], "photo": "assets/menu/1523362.webp", "featured": true},
          {"name": "Caju Cajá", "description": "Caju, tangerina, shrub de caju e licor de cajá.", "prices": [{"label": "Cachaça", "amount": 29.9}, {"label": "Vodka Smirnoff", "amount": 32.9}, {"label": "Gin Gordon's", "amount": 34.9}], "photo": "assets/menu/1523363.webp"},
          {"name": "Maracajá", "description": "Maracujá, licor de cajá, açúcar e alecrim.", "prices": [{"label": "Cachaça", "amount": 29.9}, {"label": "Vodka Smirnoff", "amount": 32.9}, {"label": "Gin Gordon's", "amount": 34.9}], "photo": "assets/menu/1523364.webp"},
          {"name": "Cerrado Tropical", "description": "Abacaxi, tangerina, coco, limão e alecrim.", "prices": [{"label": "Cachaça", "amount": 29.9}, {"label": "Vodka Smirnoff", "amount": 32.9}, {"label": "Gin Gordon's", "amount": 34.9}], "photo": "assets/menu/1523365.webp"},
          {"name": "Violeta", "description": "Morango, amora, caju e limão.", "prices": [{"label": "Cachaça", "amount": 29.9}, {"label": "Vodka Smirnoff", "amount": 32.9}, {"label": "Gin Gordon's", "amount": 34.9}], "photo": "assets/menu/1523366.webp"},
          {"name": "Limãozinho", "description": "Limão, gengibre, açúcar e hortelã.", "prices": [{"label": "Cachaça", "amount": 29.9}, {"label": "Vodka Smirnoff", "amount": 32.9}, {"label": "Gin Gordon's", "amount": 34.9}], "photo": "assets/menu/1523367.webp"},
          {"name": "Frutas da Estação", "description": "Limão, morango, abacaxi ou maracujá.", "prices": [{"label": "Cachaça", "amount": 29.9}, {"label": "Vodka Smirnoff", "amount": 32.9}, {"label": "Gin Gordon's", "amount": 34.9}], "photo": "assets/menu/1523368.webp"},
        ],
      },
      {
        title: "Clássicos",
        items: [
          {"name": "Negroni", "description": "Gin Gordon’s, Campari, vermute rosso e laranja.", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1523345.webp"},
          {"name": "Cozumel", "description": "Cerveja com limão, sal e gelo.", "prices": [{"label": "", "amount": 24.9}], "photo": "assets/menu/1523346.webp"},
          {"name": "Mojito", "description": "Rum branco, hortelã, limão, açúcar e água com gás.", "prices": [{"label": "", "amount": 29.9}], "photo": "assets/menu/1523347.webp"},
          {"name": "Cosmopolitan", "description": "Vodka Smirnoff, licor de laranja, cranberry e limão-siciliano.", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1540174.webp"},
          {"name": "Gengibrada", "description": "Vodka Smirnoff, gengibre, limão-taiti e açúcar.", "prices": [{"label": "", "amount": 29.9}], "photo": "assets/menu/1523348.webp"},
          {"name": "Moscow Mule", "description": "Vodka Smirnoff, limão-taiti, xarope e espuma de gengibre com hortelã.", "prices": [{"label": "", "amount": 29.9}], "photo": "assets/menu/1523349.webp"},
          {"name": "Aperol Spritz", "description": "Aperol e espumante brut com laranja.", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1523351.webp"},
          {"name": "Margarita", "description": "Tequila Jose Cuervo prata, Cointreau e limão, com sal na borda.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523352.webp"},
          {"name": "Dry Martini", "description": "Gin Gordon’s, vermute seco e azeitona.", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1540212.webp"},
          {"name": "Carajillo", "description": "Espresso com Licor 43.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1550940.webp"},
          {"name": "Whisky Sour", "description": "Bourbon, Cointreau, limão, açúcar e Angostura.", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1523353.webp"},
        ],
      },
      {
        title: "Drinks com gin",
        items: [
          {"name": "Fitzgerald", "description": "Gin Gordon’s, limão, açúcar e Angostura.", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1523350.webp"},
          {"name": "Tropical Gin", "description": "Gin Gordon’s, Red Bull Tropical e laranja-baía.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523354.webp"},
          {"name": "Caju Fitzgerald", "description": "Gin Gordon’s com infusão de caju, xarope de caju com noz-moscada, Angostura e limão-taiti.", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1523355.webp"},
          {"name": "Gin Tônica", "description": "Gin Gordon’s com tônica, limão-siciliano e alecrim.", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1523356.webp"},
          {"name": "Gin Frutado Mule", "description": "Gin Gordon’s, morango, frutas vermelhas com cardamomo, limão, caramelo salgado, manjericão e espuma de gengibre.", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1523357.webp"},
          {"name": "Melancita", "description": "Gin Gordon’s, Red Bull de melancia e laranja.", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523360.webp"},
        ],
      },
      {
        title: "Troque seu destilado",
        note: "Acréscimo pela troca do destilado.",
        items: [
          {"name": "Troque Sua Vodka", "description": "Ketel One.", "prices": [{"label": "", "amount": 7.9}], "photo": "assets/menu/1523369.webp"},
          {"name": "Troque Seu Gin", "description": "Tanqueray.", "prices": [{"label": "", "amount": 7.9}], "photo": "assets/menu/1523361.webp"},
          {"name": "Troque Sua Cachaça", "description": "Cachaça Caju Limão Ouro.", "prices": [{"label": "", "amount": 7.9}], "photo": "assets/menu/1527079.webp"},
        ],
      },
      {
        title: "Doses de cachaça",
        items: [
          {"name": "Cachaça Caju Limão Ouro", "prices": [{"label": "", "amount": 19.9}]},
          {"name": "Vale Verde", "description": "50 ml", "prices": [{"label": "", "amount": 19.9}]},
          {"name": "Cachaça de Jambu", "description": "50 ml", "prices": [{"label": "", "amount": 19.9}]},
          {"name": "Germana", "description": "50 ml", "prices": [{"label": "", "amount": 17.9}]},
          {"name": "Lua Nova", "description": "50 ml", "prices": [{"label": "", "amount": 17.9}]},
          {"name": "Espírito de Minas", "description": "50 ml", "prices": [{"label": "", "amount": 24.9}]},
          {"name": "Weberhaus", "description": "50 ml", "prices": [{"label": "", "amount": 22.9}]},
        ],
      },
      {
        title: "Doses de vodka",
        items: [
          {"name": "Cîroc", "description": "50 ml", "prices": [{"label": "", "amount": 34.9}]},
          {"name": "Ketel One", "description": "50 ml", "prices": [{"label": "", "amount": 27.9}]},
        ],
      },
      {
        title: "Doses de gin",
        items: [
          {"name": "Tanqueray", "description": "50 ml", "prices": [{"label": "", "amount": 29.9}]},
          {"name": "Gordon's", "prices": [{"label": "", "amount": 24.9}]},
        ],
      },
      {
        title: "Doses de whisky",
        items: [
          {"name": "Gold Label", "description": "50 ml", "prices": [{"label": "", "amount": 44.9}]},
          {"name": "Black Label", "description": "50 ml", "prices": [{"label": "", "amount": 34.9}]},
          {"name": "Bulleit Bourbon", "prices": [{"label": "", "amount": 37.9}]},
          {"name": "Old Parr", "prices": [{"label": "Pequeno", "amount": 27.9}]},
          {"name": "Buchanan's Deluxe", "description": "50 ml", "prices": [{"label": "", "amount": 29.9}]},
        ],
      },
      {
        title: "Doses de licor",
        items: [
          {"name": "Baileys", "description": "50 ml", "prices": [{"label": "", "amount": 27.9}]},
          {"name": "Licor 43", "description": "50 ml", "prices": [{"label": "", "amount": 29.9}]},
          {"name": "Ballena Morango", "description": "50 ml", "prices": [{"label": "", "amount": 27.9}]},
          {"name": "Batidinha de Coco", "prices": [{"label": "", "amount": 22.9}]},
        ],
      },
      {
        title: "Doses diversas",
        items: [
          {"name": "Tequila Ouro", "description": "50 ml", "prices": [{"label": "", "amount": 24.9}]},
          {"name": "Tequila Prata", "description": "50 ml", "prices": [{"label": "", "amount": 24.9}]},
          {"name": "Campari", "description": "50 ml", "prices": [{"label": "", "amount": 17.9}]},
          {"name": "Rum Havana 7 Anos", "prices": [{"label": "", "amount": 34.9}]},
          {"name": "Tequila Don Julio", "description": "50 ml", "prices": [{"label": "", "amount": 44.9}]},
        ],
      },
    ],
  },
  {
    id: "vinhos",
    name: "Vinhos",
    sections: [
      {
        title: "Espumantes",
        items: [
          {"name": "Itália · Vulcanici Brut Rosé", "prices": [{"label": "", "amount": 179.9}], "photo": "assets/menu/1534115.webp", "featured": true, "preview": "assets/menu/destaques/1534115.webp"},
          {"name": "Brasil ·  1913 Branco Brut", "description": "Chardonnay da Aurora, de Bento Gonçalves.", "prices": [{"label": "", "amount": 119.9}], "photo": "assets/menu/1523396.webp"},
          {"name": "Brasil · 1913 Brut Rosé", "description": "Pinot Noir e Riesling da Aurora, de Bento Gonçalves.", "prices": [{"label": "", "amount": 119.9}], "photo": "assets/menu/1523397.webp"},
          {"name": "França · Piper Heidsieck Champagne", "description": "Champagne Cuvée Brut.", "prices": [{"label": "", "amount": 749.9}], "photo": "assets/menu/1523398.webp"},
        ],
      },
      {
        title: "Vinhos brancos",
        items: [
          {"name": "Argentina · Clara Benegas Chardonnay", "prices": [{"label": "", "amount": 169.9}], "photo": "assets/menu/1523399.webp", "featured": true, "preview": "assets/menu/destaques/1523399.webp"},
          {"name": "Argentina · Malacara Chardonnay", "prices": [{"label": "", "amount": 179.9}], "photo": "assets/menu/1523400.webp"},
          {"name": "França · Maison Goichot Petit Chablis", "prices": [{"label": "", "amount": 579.9}], "photo": "assets/menu/1534111.webp"},
          {"name": "Itália · Collezione Pinot Grigio Delle DOC", "prices": [{"label": "", "amount": 189.9}], "photo": "assets/menu/1523404.webp"},
          {"name": "Chile ·  Chaka Chardonnay", "prices": [{"label": "", "amount": 144.9}], "photo": "assets/menu/1523403.webp"},
          {"name": "Uruguai ·  Toscanini Blanc de Blancs", "description": "Sauvignon Blanc de Paso Cuello.", "prices": [{"label": "", "amount": 159.9}], "photo": "assets/menu/1523401.webp"},
        ],
      },
      {
        title: "Vinhos rosés",
        items: [
          {"name": "Portugal · Monteiro Torres", "description": "Alentejano.", "prices": [{"label": "", "amount": 139.9}], "photo": "assets/menu/1523406.webp"},
          {"name": "França · Cuvée Sidoine", "description": "Grenache Noir, Merlot e Syrah da Marrenon, Méditerranée.", "prices": [{"label": "", "amount": 199.9}], "photo": "assets/menu/1523407.webp"},
          {"name": "Uruguai · Toscanini Rosé", "prices": [{"label": "", "amount": 119.9}], "photo": "assets/menu/1523408.webp"},
        ],
      },
      {
        title: "Vinhos tintos",
        items: [
          {"name": "Argentina · Catena Malbec", "prices": [{"label": "", "amount": 359.9}], "photo": "assets/menu/1523409.webp", "featured": true, "preview": "assets/menu/destaques/1523409.webp"},
          {"name": "Argentina · Angelica Zapata", "prices": [{"label": "", "amount": 719.9}], "photo": "assets/menu/1523411.webp"},
          {"name": "Argentina · Malacara Malbec", "prices": [{"label": "", "amount": 179.9}], "photo": "assets/menu/1523410.webp"},
          {"name": "Chile · Chaka Carmenere", "prices": [{"label": "", "amount": 144.9}], "photo": "assets/menu/1523412.webp"},
          {"name": "Chile · Donoso Group Estate", "description": "Cabernet Sauvignon.", "prices": [{"label": "", "amount": 119.9}], "photo": "assets/menu/1523413.webp"},
          {"name": "Chile · Pacha Reserva Cabernet Sauvignon", "description": "Valle Central.", "prices": [{"label": "", "amount": 194.9}], "photo": "assets/menu/1523414.webp"},
          {"name": "França ·  Le Petit Maynne", "description": "Bordeaux.", "prices": [{"label": "", "amount": 199.9}], "photo": "assets/menu/1523416.webp"},
          {"name": "Itália · Collezione Primitivo IGT", "prices": [{"label": "", "amount": 199.9}], "photo": "assets/menu/1523417.webp"},
          {"name": "Espanha · Aradon Tempranillo", "prices": [{"label": "", "amount": 199.9}], "photo": "assets/menu/1523415.webp"},
          {"name": "Portugal · Monteiro Torres", "prices": [{"label": "", "amount": 189.9}], "photo": "assets/menu/1534116.webp"},
          {"name": "Uruguai · Toscanini Tannat", "prices": [{"label": "", "amount": 159.9}], "photo": "assets/menu/1523420.webp"},
        ],
      },
      {
        title: "Meia garrafa e taças",
        items: [
          {"name": "Argentina · Vasco Viejo Blend Tinto (1/2 garrafa)", "description": "375 ml", "prices": [{"label": "", "amount": 74.9}], "photo": "assets/menu/1534110.webp"},
          {"name": "Argentina · Vasco Viejo Blend Branco (1/2 garrafa)", "description": "375 ml", "prices": [{"label": "", "amount": 74.9}], "photo": "assets/menu/1534109.webp"},
          {"name": "Argentina · Luna Benegas Cabernet Sauvignon (Taça)", "description": "190 ml", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1533527.webp"},
          {"name": "Argentina · Clara Benegas Chardonnay (Taça)", "description": "190 ml", "prices": [{"label": "", "amount": 37.9}], "photo": "assets/menu/1534108.webp"},
          {"name": "Brasil · Espumante 1913 BRUT (1/4 garrafa)", "description": "187 ml", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523423.webp"},
          {"name": "Brasil · Espumante 1913 Rosé (1/4 garrafa)", "description": "187 ml", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1523424.webp"},
        ],
      },
    ],
  },
  {
    id: "lojinha-do-caju",
    name: "Lojinha do Caju",
    sections: [
      {
        title: "Lojinha do Caju",
        note: "Vestuário e casa.",
        items: [
          {"name": "T-shirt Caju off-white", "description": "Camiseta de algodão.", "prices": [{"label": "", "amount": 119.9}], "photo": "assets/menu/1568980.webp", "featured": true, "preview": "assets/menu/destaques/1568980.webp"},
          {"name": "T-shirt Caju Verde Militar", "description": "Camiseta de algodão.", "prices": [{"label": "", "amount": 119.9}], "photo": "assets/menu/1568981.webp"},
          {"name": "Boné Cajuzinho Verde Militar", "prices": [{"label": "", "amount": 79.9}], "photo": "assets/menu/1568983.webp", "featured": true},
          {"name": "Boné Alma de Boteco Areia", "prices": [{"label": "", "amount": 79.9}], "photo": "assets/menu/1568984.webp"},
          {"name": "Porta-copo Caju Limão", "description": "Azulejo personalizado do boteco.", "prices": [{"label": "", "amount": 24.9}], "photo": "assets/menu/1568985.webp"},
          {"name": "Tulipa de Cristal do Caju", "prices": [{"label": "", "amount": 34.9}], "photo": "assets/menu/1568986.webp", "featured": true},
          {"name": "Jarrinha Retrô do Caju", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1568987.webp"},
          {"name": "Pratinho Caju Limão", "prices": [{"label": "", "amount": 39.9}], "photo": "assets/menu/1568990.webp"},
        ],
      },
      {
        title: "Empório",
        items: [
          {"name": "Cachaça Premium Caju Ouro", "description": "Cachaça do Alambique Capueira.", "prices": [{"label": "", "amount": 119.9}], "photo": "assets/menu/1568991.webp"},
          {"name": "Pimentinha Caju · Limão Siciliano", "description": "Pimenta suave com limão-siciliano.", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1568992.webp"},
          {"name": "Pimentinha Caju · Malagueta", "description": "Pimenta de ardor médio.", "prices": [{"label": "", "amount": 19.9}], "photo": "assets/menu/1568993.webp"},
        ],
      },
    ],
  },
];

// O gerador da versão para impressão usa os mesmos dados do site.
if (typeof module !== 'undefined') module.exports = botecoMenu;

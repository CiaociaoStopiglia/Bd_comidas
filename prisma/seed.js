import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Inserindo comidas e bebidas reais no banco de dados

  // Comidas e Bebidas (8 existentes)
  await prisma.comida.create({
    data: {
      nome: "Feijoada",
      tipo: "Prato principal",
      preco: 39.90, // Preço realista
      descricao: "Tradicional feijoada brasileira, servida com arroz, farofa, couve e laranja.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Pizza Margherita",
      tipo: "Prato principal",
      preco: 29.90, // Preço realista
      descricao: "Pizza com molho de tomate, mozzarella de búfala, manjericão e azeite.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Hambúrguer Clássico",
      tipo: "Lanche",
      preco: 24.90, // Preço realista
      descricao: "Hambúrguer de carne bovina, queijo, alface, tomate e molho especial.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Risoto de Funghi",
      tipo: "Prato principal",
      preco: 49.90, // Preço realista
      descricao: "Risoto cremoso com cogumelos funghi e toque de parmesão.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Caipirinha",
      tipo: "Bebida",
      preco: 18.00, // Preço realista
      descricao: "Clássica caipirinha com limão, cachaça, açúcar e gelo.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Suco de Laranja Natural",
      tipo: "Bebida",
      preco: 8.50, // Preço realista
      descricao: "Suco fresco feito com laranjas selecionadas.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Cerveja Pilsen",
      tipo: "Bebida",
      preco: 12.00, // Preço realista
      descricao: "Cerveja gelada tipo Pilsen, leve e refrescante.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Água Mineral",
      tipo: "Bebida",
      preco: 3.00, // Preço realista
      descricao: "Água mineral com ou sem gás, em garrafa de 500ml.",
    },
  });

  // --- Novos 42 itens para totalizar 50 ---

  // Pratos Principais (Mais 7)
  await prisma.comida.create({
    data: {
      nome: "Picanha Grelhada",
      tipo: "Prato principal",
      preco: 65.00,
      descricao: "Picanha suculenta grelhada, acompanhada de arroz biro-biro e batata frita.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Salmão ao Molho de Maracujá",
      tipo: "Prato principal",
      preco: 58.50,
      descricao: "Filé de salmão grelhado com molho agridoce de maracujá e purê de batatas.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Lasanha Bolonhesa",
      tipo: "Prato principal",
      preco: 35.00,
      descricao: "Clássica lasanha com camadas de massa fresca, molho bolonhesa e queijo mussarela.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Frango à Parmegiana",
      tipo: "Prato principal",
      preco: 42.90,
      descricao: "Filé de frango empanado e gratinado com queijo e molho de tomate, servido com arroz.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Nhoque de Batata com Ragu",
      tipo: "Prato principal",
      preco: 38.90,
      descricao: "Nhoque de batata caseiro servido com um saboroso ragu de carne.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Tacos de Camarão",
      tipo: "Prato principal",
      preco: 45.00,
      descricao: "Três tortillas recheadas com camarão salteado, repolho, pico de gallo e molho picante.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Moqueca Baiana",
      tipo: "Prato principal",
      preco: 59.90,
      descricao: "Moqueca tradicional com peixe e camarão, azeite de dendê e leite de coco, acompanhada de arroz e pirão.",
    },
  });

  // Lanches/Acompanhamentos/Petiscos (Mais 10)
  await prisma.comida.create({
    data: {
      nome: "Porção de Batata Frita",
      tipo: "Acompanhamento",
      preco: 15.00,
      descricao: "Batatas fritas crocantes, temperadas com sal.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Pastel de Queijo",
      tipo: "Petisco",
      preco: 6.00,
      descricao: "Pastel frito com recheio de queijo mussarela.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Sanduíche de Pernil",
      tipo: "Lanche",
      preco: 28.00,
      descricao: "Pernil desfiado, queijo prato e vinagrete no pão francês.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Coxinhas de Frango",
      tipo: "Petisco",
      preco: 22.00,
      descricao: "Porção com 8 mini coxinhas de frango com catupiry.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Escondidinho de Carne Seca",
      tipo: "Petisco",
      preco: 32.00,
      descricao: "Purê de mandioca cremoso cobrindo carne seca desfiada e gratinada.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Hambúrguer Vegetariano",
      tipo: "Lanche",
      preco: 26.50,
      descricao: "Hambúrguer de grão-de-bico, queijo coalho, rúcula e maionese de alho.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Mini Salada Caesar",
      tipo: "Acompanhamento",
      preco: 19.90,
      descricao: "Alface americana, croutons, queijo parmesão e molho Caesar.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Pizza Calabresa",
      tipo: "Prato principal",
      preco: 32.90,
      descricao: "Pizza com molho de tomate, mussarela, calabresa fatiada e cebola.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Hot Dog Gourmet",
      tipo: "Lanche",
      preco: 18.00,
      descricao: "Salsicha artesanal, purê de batata, maionese temperada e batata palha.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Omelete de Legumes",
      tipo: "Prato principal",
      preco: 21.00,
      descricao: "Omelete com queijo, tomate, cebola e pimentão, servida com salada.",
    },
  });

  // Sobremesas (Mais 5)
  await prisma.comida.create({
    data: {
      nome: "Pudim de Leite",
      tipo: "Sobremesa",
      preco: 15.00,
      descricao: "Pudim de leite condensado com calda de caramelo.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Bolo de Chocolate",
      tipo: "Sobremesa",
      preco: 12.00,
      descricao: "Fatia de bolo de chocolate cremoso com cobertura de brigadeiro.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Mousse de Maracujá",
      tipo: "Sobremesa",
      preco: 10.00,
      descricao: "Mousse leve e aerada de maracujá natural.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Açaí na Tigela",
      tipo: "Sobremesa",
      preco: 19.00,
      descricao: "Açaí congelado batido com banana, granola e mel.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Churros com Doce de Leite",
      tipo: "Sobremesa",
      preco: 14.50,
      descricao: "Porção de churros crocantes, polvilhados com açúcar e canela, acompanhados de doce de leite.",
    },
  });

  // Bebidas (Mais 20)
  await prisma.comida.create({
    data: {
      nome: "Refrigerante Lata",
      tipo: "Bebida",
      preco: 6.00,
      descricao: "Diversos sabores em lata (Coca-Cola, Guaraná, Soda).",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Cerveja IPA Artesanal",
      tipo: "Bebida",
      preco: 25.00,
      descricao: "Cerveja India Pale Ale, amarga e aromática.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Vinho Tinto (Taça)",
      tipo: "Bebida",
      preco: 28.00,
      descricao: "Taça de vinho tinto da casa, seco e frutado.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Chá Gelado de Pêssego",
      tipo: "Bebida",
      preco: 7.00,
      descricao: "Chá preto gelado com sabor natural de pêssego.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Café Expresso",
      tipo: "Bebida",
      preco: 5.00,
      descricao: "Expresso forte e aromático.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Milkshake de Baunilha",
      tipo: "Bebida",
      preco: 22.00,
      descricao: "Milkshake cremoso de baunilha com chantilly.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Limonada Suíça",
      tipo: "Bebida",
      preco: 9.50,
      descricao: "Limonada feita com limão, leite condensado e hortelã.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Cerveja Long Neck Sem Álcool",
      tipo: "Bebida",
      preco: 10.00,
      descricao: "Cerveja sem álcool, leve e refrescante em garrafa Long Neck.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Sakerinha de Morango",
      tipo: "Bebida",
      preco: 21.00,
      descricao: "Coquetel com saquê, morangos frescos, açúcar e gelo.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Água Tônica",
      tipo: "Bebida",
      preco: 7.50,
      descricao: "Água tônica gelada em lata ou garrafa.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Gim Tônica Clássica",
      tipo: "Bebida",
      preco: 29.00,
      descricao: "Gim premium, água tônica e fatias de limão.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Smoothie de Manga",
      tipo: "Bebida",
      preco: 14.00,
      descricao: "Bebida cremosa e gelada de manga com iogurte.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Licor de Amarula",
      tipo: "Bebida",
      preco: 20.00,
      descricao: "Dose de licor cremoso de Amarula.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Chocolate Quente Cremoso",
      tipo: "Bebida",
      preco: 16.00,
      descricao: "Chocolate quente denso e cremoso, perfeito para dias frios.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Cerveja Lager Mexicana",
      tipo: "Bebida",
      preco: 15.00,
      descricao: "Cerveja tipo Lager de origem mexicana, servida com fatia de limão.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Shot de Tequila",
      tipo: "Bebida",
      preco: 18.00,
      descricao: "Dose de tequila prata, servida com sal e limão.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Suco de Abacaxi com Hortelã",
      tipo: "Bebida",
      preco: 9.00,
      descricao: "Suco refrescante de abacaxi batido com hortelã fresca.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Cuba Libre",
      tipo: "Bebida",
      preco: 23.00,
      descricao: "Rum, refrigerante de cola, gelo e limão.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Espumante (Taça)",
      tipo: "Bebida",
      preco: 26.00,
      descricao: "Taça de espumante brut, ideal para celebrar.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Cerveja Escura Stout",
      tipo: "Bebida",
      preco: 19.00,
      descricao: "Cerveja escura tipo Stout, com notas de café e chocolate.",
    },
  });
  
  // Pratos Principais (Mais 3)
  await prisma.comida.create({
    data: {
      nome: "Filé Mignon ao Molho Madeira",
      tipo: "Prato principal",
      preco: 62.00,
      descricao: "Filé mignon com molho madeira e champignon, servido com batata sauté.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Peixe Grelhado com Legumes",
      tipo: "Prato principal",
      preco: 54.00,
      descricao: "Peixe branco grelhado e mix de legumes cozidos no vapor.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Pizza Quatro Queijos",
      tipo: "Prato principal",
      preco: 34.90,
      descricao: "Pizza com mussarela, provolone, parmesão e gorgonzola.",
    },
  });

  // Lanches/Petiscos (Mais 5)
  await prisma.comida.create({
    data: {
      nome: "Bolinho de Bacalhau",
      tipo: "Petisco",
      preco: 38.00,
      descricao: "Porção com 8 bolinhos de bacalhau, crocantes por fora e macios por dentro.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Bruschetta de Tomate e Manjericão",
      tipo: "Petisco",
      preco: 25.00,
      descricao: "Fatias de pão italiano torradas com tomate, alho, manjericão e azeite.",
    },
  });
  
  await prisma.comida.create({
    data: {
      nome: "Wrap de Frango com Requeijão",
      tipo: "Lanche",
      preco: 23.50,
      descricao: "Tortilla integral recheada com frango desfiado, requeijão e alface.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Tábua de Frios",
      tipo: "Petisco",
      preco: 55.00,
      descricao: "Seleção de queijos e embutidos, pães e azeitonas.",
    },
  });

  await prisma.comida.create({
    data: {
      nome: "Mini Churros Salgados",
      tipo: "Petisco",
      preco: 17.00,
      descricao: "Mini churros salgados de provolone com geleia de pimenta.",
    },
  });


  console.log("Seed de 50 comidas e bebidas executado com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
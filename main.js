const { createApp } = Vue;

createApp({
  data() {
    return {
      // Contador e menu
      contador: 0,
      menuAberto: false,

      // Lista de produtos
      produtos: [
        { id: 1, nome: 'Caderno', preco: 15.00, imagem: 'img/caderno.jpg', alt: 'Caderno espiral escolar' },
        { id: 2, nome: 'Apontador', preco: 1.20, imagem: 'img/apontador.jpg', alt: 'Apontador escolar colorido' },
        { id: 3, nome: 'Estojo', preco: 8.50, imagem: 'img/estojo.jpg', alt: 'Estojo escolar com zíper' }
      ],

      // Produtos adicionados ao carrinho
      carrinho: [],

      // Formulário e lista de inscritos
      novoInscrito: {
        nome: '',
        detalhe: ''
      },
      inscritos: [
        { nome: 'Ana Clara Silva', detalhe: 'Turma A - Manhã' },
        { nome: 'Lucas Mendes', detalhe: 'Turma B - Tarde' },
        { nome: 'Mariana Costa', detalhe: 'Turma A - Manhã' }
      ]
    };
  },

  computed: {
    totalCarrinho() {
      return this.carrinho.reduce((soma, item) => soma + item.preco, 0);
    }
  },

  methods: {
    // Adicionar produto ao carrinho
    adicionarCarrinho(p) {
      this.carrinho.push(p);
    },

    // Remover produto do carrinho pelo índice
    removerCarrinho(idx) {
      this.carrinho.splice(idx, 1);
    },

    // Adicionar participante à lista de inscritos
    adicionarInscrito() {
      const nome = this.novoInscrito.nome.trim();
      const detalhe = this.novoInscrito.detalhe.trim() || 'Participante';
      if (!nome) return;

      this.inscritos.push({ nome, detalhe });
      this.novoInscrito.nome = '';
      this.novoInscrito.detalhe = '';
    },

    // Remover participante da lista de inscritos
    removerInscrito(idx) {
      this.inscritos.splice(idx, 1);
    }
  }
}).mount('body');

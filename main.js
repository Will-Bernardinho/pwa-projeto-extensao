const { createApp } = Vue;

createApp({
  data() {
    return {
      menuAberto: false,
      contador: 0,
      produtos: [
        {
          id: 1,
          nome: 'Caderno Oficial — Material Escolar',
          preco: 30.00,
          alt: 'Ilustração de Material Escolar'
        },
        {
          id: 2,
          nome: 'Kit Canetas & Régua — Material Escolar',
          preco: 30.00,
          alt: 'Ilustração de Material Escolar'
        },
        {
          id: 3,
          nome: 'Oficina de Raciocínio — Atividade',
          preco: 30.00,
          alt: 'Ilustração de Atividade'
        },
        {
          id: 4,
          nome: 'Laboratório Prático — Atividade',
          preco: 30.00,
          alt: 'Ilustração de Atividade'
        },
        {
          id: 5,
          nome: 'Feira de Ciências — Eventos',
          preco: 30.00,
          alt: 'Ilustração de Eventos'
        },
        {
          id: 6,
          nome: 'Encontro com Professores — Eventos',
          preco: 30.00,
          alt: 'Ilustração de Eventos'
        }
      ],
      carrinho: [],
      novoInscrito: {
        nome: '',
        detalhe: ''
      },
      inscritos: []
    };
  },
  computed: {
    totalCarrinho() {
      return this.carrinho.reduce((soma, item) => soma + Number(item.preco), 0);
    }
  },
  methods: {
    adicionarCarrinho(produto) {
      this.carrinho.push({ ...produto });
    },
    removerCarrinho(index) {
      this.carrinho.splice(index, 1);
    },
    adicionarInscrito() {
      if (!this.novoInscrito.nome.trim()) return;
      this.inscritos.push({
        nome: this.novoInscrito.nome.trim(),
        detalhe: this.novoInscrito.detalhe.trim() || 'Turma Geral'
      });
      this.novoInscrito.nome = '';
      this.novoInscrito.detalhe = '';
    },
    removerInscrito(index) {
      this.inscritos.splice(index, 1);
    }
  }
}).mount('#app');
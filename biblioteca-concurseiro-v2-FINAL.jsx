import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, BookOpen, Video, FileText, ClipboardList, Award, ExternalLink, Shield, Target, Users, Gavel, Brain, Globe, Calculator, Scale, Building, AlertTriangle, Heart, Copy, Check } from 'lucide-react';

// =====================================================
// DADOS DAS CARREIRAS
// =====================================================

const carreirasData = {
  policiais: {
    id: 'policiais',
    nome: 'Carreiras Policiais',
    descricao: 'PF, PRF, PC, PM, Perito, Delegado e mais',
    cor: '#1e3a8a',
    corSecundaria: '#3b82f6',
    imagem: 'https://cdn.eadplataforma.app/client/port230763/upload/crop/product/photo/cce0c66a1182ad44f3ba5993ced2ed1f_prancheta-2-copiar-3312jpg.jpg-product-photo-detail-mobile.jpg',
    cargos: [
      {
        id: 'pf-agente',
        nome: 'Polícia Federal - Agente',
        salario: 'R$ 12.522,50',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: Shield },
          { id: 'legislacao-especial', nome: 'Legislação Especial', icon: ClipboardList },
          { id: 'contabilidade', nome: 'Contabilidade', icon: Calculator },
          { id: 'estatistica', nome: 'Estatística', icon: Target },
        ]
      },
      {
        id: 'pf-escrivao',
        nome: 'Polícia Federal - Escrivão',
        salario: 'R$ 12.522,50',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: Shield },
          { id: 'legislacao-especial', nome: 'Legislação Especial', icon: ClipboardList },
          { id: 'contabilidade', nome: 'Contabilidade', icon: Calculator },
          { id: 'estatistica', nome: 'Estatística', icon: Target },
        ]
      },
      {
        id: 'prf',
        nome: 'Polícia Rodoviária Federal',
        salario: 'R$ 10.790,87',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: Shield },
          { id: 'legislacao-transito', nome: 'Legislação de Trânsito', icon: AlertTriangle },
          { id: 'fisica', nome: 'Física', icon: Target },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Heart },
        ]
      },
      {
        id: 'pc',
        nome: 'Polícia Civil (Investigador/Escrivão)',
        salario: 'R$ 4.500 a R$ 8.000 (varia por estado)',
        escolaridade: 'Nível Superior',
        banca: 'Varia por estado',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: Shield },
          { id: 'legislacao-especial', nome: 'Legislação Penal Especial', icon: ClipboardList },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Heart },
          { id: 'medicina-legal', nome: 'Medicina Legal', icon: Users },
        ]
      },
      {
        id: 'pm',
        nome: 'Polícia Militar (Soldado)',
        salario: 'R$ 3.500 a R$ 5.500 (varia por estado)',
        escolaridade: 'Nível Médio',
        banca: 'Varia por estado',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Heart },
          { id: 'historia', nome: 'História do Brasil', icon: BookOpen },
          { id: 'geografia', nome: 'Geografia', icon: Globe },
        ]
      },
      {
        id: 'policia-penal',
        nome: 'Polícia Penal (Agente Penitenciário)',
        salario: 'R$ 4.000 a R$ 7.000 (varia por estado)',
        escolaridade: 'Nível Médio/Superior',
        banca: 'Varia por estado',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'execucao-penal', nome: 'Execução Penal (LEP)', icon: Shield },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Heart },
        ]
      },
    ]
  },
  militares: {
    id: 'militares',
    nome: 'Carreiras Militares',
    descricao: 'Exército, Marinha, Aeronáutica, ESA, EsPCEx, EEAR',
    cor: '#166534',
    corSecundaria: '#22c55e',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Coat_of_arms_of_the_Brazilian_Army.svg/800px-Coat_of_arms_of_the_Brazilian_Army.svg.png',
    cargos: [
      {
        id: 'espcex',
        nome: 'EsPCEx - Oficial do Exército',
        salario: 'R$ 7.315,00 (após formação)',
        escolaridade: 'Nível Médio (17 a 22 anos)',
        banca: 'Exército Brasileiro',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'fisica-militar', nome: 'Física', icon: Target },
          { id: 'quimica', nome: 'Química', icon: Brain },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
          { id: 'historia', nome: 'História do Brasil', icon: BookOpen },
          { id: 'geografia', nome: 'Geografia', icon: Globe },
          { id: 'redacao', nome: 'Redação', icon: FileText },
        ]
      },
      {
        id: 'esa',
        nome: 'ESA - Sargento do Exército',
        salario: 'R$ 3.825,00 a R$ 5.049,00',
        escolaridade: 'Nível Médio (17 a 24 anos)',
        banca: 'Exército Brasileiro',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'historia', nome: 'História do Brasil', icon: BookOpen },
          { id: 'geografia', nome: 'Geografia do Brasil', icon: Globe },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
          { id: 'redacao', nome: 'Redação', icon: FileText },
        ]
      },
      {
        id: 'eear',
        nome: 'EEAR - Sargento da Aeronáutica',
        salario: 'R$ 3.825,00 a R$ 5.988,00',
        escolaridade: 'Nível Médio (17 a 24 anos)',
        banca: 'Aeronáutica',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'fisica-militar', nome: 'Física', icon: Target },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
        ]
      },
      {
        id: 'eam',
        nome: 'EAM - Aprendiz de Marinheiro',
        salario: 'R$ 1.334,00 (formação) / R$ 3.825,00 (após)',
        escolaridade: 'Nível Médio (18 a 22 anos)',
        banca: 'Marinha do Brasil',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'ciencias', nome: 'Ciências (Física/Química)', icon: Brain },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
        ]
      },
      {
        id: 'fuzileiro-naval',
        nome: 'Fuzileiro Naval - Marinha',
        salario: 'R$ 1.334,00 (formação) / R$ 3.825,00 (após)',
        escolaridade: 'Nível Médio (18 a 22 anos)',
        banca: 'Marinha do Brasil',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'ciencias', nome: 'Ciências (Física/Química)', icon: Brain },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
        ]
      },
      {
        id: 'oficial-marinha',
        nome: 'Oficial da Marinha (Nível Superior)',
        salario: 'R$ 9.070,00 a R$ 10.306,00',
        escolaridade: 'Nível Superior (até 35 anos)',
        banca: 'Marinha do Brasil',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
          { id: 'conhecimentos-especificos', nome: 'Conhecimentos Específicos', icon: Brain },
          { id: 'redacao', nome: 'Redação', icon: FileText },
        ]
      },
    ]
  },
  fiscais: {
    id: 'fiscais',
    nome: 'Carreiras Fiscais',
    descricao: 'Receita Federal, SEFAZ, ISS, Auditor Fiscal',
    cor: '#b45309',
    corSecundaria: '#f59e0b',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2910/2910768.png',
    cargos: [
      {
        id: 'auditor-receita-federal',
        nome: 'Auditor Fiscal da Receita Federal',
        salario: 'R$ 23.847,00 a R$ 29.760,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'FGV / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-tributario', nome: 'Direito Tributário', icon: Gavel },
          { id: 'contabilidade-geral', nome: 'Contabilidade Geral', icon: Calculator },
          { id: 'auditoria', nome: 'Auditoria', icon: ClipboardList },
          { id: 'legislacao-aduaneira', nome: 'Legislação Aduaneira', icon: Shield },
          { id: 'comercio-internacional', nome: 'Comércio Internacional', icon: Globe },
          { id: 'economia', nome: 'Economia', icon: Target },
        ]
      },
      {
        id: 'analista-tributario-rf',
        nome: 'Analista Tributário da Receita Federal',
        salario: 'R$ 12.735,00 a R$ 17.700,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'FGV / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-tributario', nome: 'Direito Tributário', icon: Gavel },
          { id: 'contabilidade-geral', nome: 'Contabilidade Geral', icon: Calculator },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'auditor-sefaz',
        nome: 'Auditor Fiscal SEFAZ (Estadual)',
        salario: 'R$ 21.000,00 a R$ 37.000,00 (varia por estado)',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'FCC / FGV / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-tributario', nome: 'Direito Tributário', icon: Gavel },
          { id: 'contabilidade-geral', nome: 'Contabilidade Geral', icon: Calculator },
          { id: 'legislacao-tributaria-estadual', nome: 'Legislação Tributária Estadual', icon: ClipboardList },
          { id: 'auditoria', nome: 'Auditoria', icon: Target },
          { id: 'economia', nome: 'Economia', icon: Globe },
        ]
      },
      {
        id: 'auditor-iss',
        nome: 'Auditor Fiscal Municipal (ISS)',
        salario: 'R$ 12.000,00 a R$ 32.000,00 (varia por município)',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'FGV / FCC / VUNESP',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'matematica-financeira', nome: 'Matemática Financeira', icon: Calculator },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-tributario', nome: 'Direito Tributário', icon: Gavel },
          { id: 'direito-civil', nome: 'Direito Civil', icon: BookOpen },
          { id: 'contabilidade-geral', nome: 'Contabilidade Geral', icon: Calculator },
          { id: 'legislacao-municipal', nome: 'Legislação Municipal', icon: ClipboardList },
        ]
      },
      {
        id: 'fiscal-tributos',
        nome: 'Fiscal de Tributos Estadual/Municipal',
        salario: 'R$ 8.000,00 a R$ 15.000,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'Varia por estado/município',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-tributario', nome: 'Direito Tributário', icon: Gavel },
          { id: 'contabilidade-geral', nome: 'Contabilidade Geral', icon: Calculator },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'tecnico-receita-federal',
        nome: 'Técnico da Receita Federal (extinto)',
        salario: 'Cargo extinto - verificar novas carreiras',
        escolaridade: 'Nível Médio',
        banca: 'ESAF (histórico)',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
    ]
  },
  bancarias: {
    id: 'bancarias',
    nome: 'Carreiras Bancárias',
    descricao: 'BB, Caixa, BNDES, Banco Central, BNB',
    cor: '#0369a1',
    corSecundaria: '#0ea5e9',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2830/2830284.png',
    cargos: [
      {
        id: 'escriturario-bb',
        nome: 'Banco do Brasil - Escriturário/Agente Comercial',
        salario: 'R$ 5.948,00 + benefícios (PLR até R$ 20 mil/ano)',
        escolaridade: 'Nível Médio',
        banca: 'CESGRANRIO',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'conhecimentos-bancarios', nome: 'Conhecimentos Bancários', icon: Building },
          { id: 'atualidades', nome: 'Atualidades do Mercado Financeiro', icon: Target },
        ]
      },
      {
        id: 'tecnico-caixa',
        nome: 'Caixa Econômica - Técnico Bancário',
        salario: 'R$ 3.762,00 a R$ 5.820,00 + benefícios',
        escolaridade: 'Nível Médio',
        banca: 'CESGRANRIO',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'conhecimentos-bancarios', nome: 'Conhecimentos Bancários', icon: Building },
          { id: 'atualidades', nome: 'Atualidades', icon: Target },
        ]
      },
      {
        id: 'analista-bndes',
        nome: 'BNDES - Analista',
        salario: 'R$ 20.900,00 + benefícios',
        escolaridade: 'Nível Superior (áreas específicas)',
        banca: 'CESGRANRIO',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Língua Inglesa', icon: Globe },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'conhecimentos-especificos-bndes', nome: 'Conhecimentos Específicos da Írea', icon: Brain },
          { id: 'economia', nome: 'Economia', icon: Target },
          { id: 'contabilidade-geral', nome: 'Contabilidade', icon: Calculator },
        ]
      },
      {
        id: 'analista-bacen',
        nome: 'Banco Central - Analista/Auditor',
        salario: 'R$ 20.924,00 a R$ 25.734,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Língua Inglesa', icon: Globe },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'economia-bacen', nome: 'Economia e Finanças', icon: Target },
          { id: 'contabilidade-geral', nome: 'Contabilidade', icon: Calculator },
          { id: 'ti-bacen', nome: 'Tecnologia da Informação', icon: Globe },
        ]
      },
      {
        id: 'tecnico-bacen',
        nome: 'Banco Central - Técnico',
        salario: 'R$ 7.938,00 a R$ 13.640,00',
        escolaridade: 'Nível Médio',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
        ]
      },
      {
        id: 'tecnico-bndes',
        nome: 'BNDES - Técnico de Suporte',
        salario: 'R$ 5.544,00 a R$ 15.729,00',
        escolaridade: 'Nível Médio',
        banca: 'CESGRANRIO',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'atualidades', nome: 'Atualidades', icon: Target },
        ]
      },
    ]
  },
  juridicas: {
    id: 'juridicas',
    nome: 'Carreiras Jurídicas',
    descricao: 'Magistratura, MP, Defensoria, Analista Judiciário',
    cor: '#7c2d12',
    corSecundaria: '#ea580c',
    imagem: 'https://cdn-icons-png.flaticon.com/512/3122/3122323.png',
    cargos: [
      {
        id: 'juiz-estadual',
        nome: 'Juiz de Direito (Magistratura Estadual)',
        salario: 'R$ 32.000,00 a R$ 37.700,00 (varia por estado)',
        escolaridade: 'Direito + 3 anos atividade jurídica + ENAM',
        banca: 'VUNESP / FGV / CEBRASPE',
        materias: [
          { id: 'direito-civil', nome: 'Direito Civil', icon: Scale },
          { id: 'direito-processual-civil', nome: 'Direito Processual Civil', icon: FileText },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: FileText },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: BookOpen },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-empresarial', nome: 'Direito Empresarial', icon: Target },
          { id: 'direito-tributario', nome: 'Direito Tributário', icon: Calculator },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Users },
          { id: 'eca', nome: 'ECA - Criança e Adolescente', icon: Users },
        ]
      },
      {
        id: 'promotor-mp',
        nome: 'Promotor de Justiça (Ministério Público)',
        salario: 'R$ 30.617,00 a R$ 35.000,00',
        escolaridade: 'Direito + 3 anos atividade jurídica',
        banca: 'VUNESP / FGV / FCC / MPDFT',
        materias: [
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: BookOpen },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-civil', nome: 'Direito Civil', icon: Scale },
          { id: 'direito-processual-civil', nome: 'Direito Processual Civil', icon: FileText },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: FileText },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Users },
          { id: 'direito-eleitoral', nome: 'Direito Eleitoral', icon: Target },
          { id: 'legislacao-mp', nome: 'Legislação Institucional do MP', icon: ClipboardList },
        ]
      },
      {
        id: 'defensor-publico',
        nome: 'Defensor Público (Estadual/Federal)',
        salario: 'R$ 25.800,00 a R$ 37.600,00',
        escolaridade: 'Direito + 3 anos atividade jurídica + OAB',
        banca: 'FGV / FCC / CEBRASPE',
        materias: [
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: BookOpen },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-civil', nome: 'Direito Civil', icon: Scale },
          { id: 'direito-processual-civil', nome: 'Direito Processual Civil', icon: FileText },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: FileText },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Users },
          { id: 'eca', nome: 'ECA - Criança e Adolescente', icon: Users },
          { id: 'legislacao-defensoria', nome: 'Legislação da Defensoria Pública', icon: ClipboardList },
        ]
      },
      {
        id: 'analista-judiciario',
        nome: 'Analista Judiciário (TJ/TRF/TRT)',
        salario: 'R$ 13.000,00 a R$ 16.000,00',
        escolaridade: 'Nível Superior (Direito ou área específica)',
        banca: 'FCC / FGV / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: BookOpen },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-processual-civil', nome: 'Direito Processual Civil', icon: Scale },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: Gavel },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'tecnico-judiciario',
        nome: 'Técnico Judiciário (TJ/TRF/TRT)',
        salario: 'R$ 8.500,00 a R$ 9.800,00',
        escolaridade: 'Nível Médio',
        banca: 'FCC / FGV / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: BookOpen },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'analista-mpu',
        nome: 'Analista/Técnico do MPU',
        salario: 'R$ 9.700,00 a R$ 16.000,00',
        escolaridade: 'Nível Superior/Médio',
        banca: 'FGV / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: BookOpen },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'legislacao-mpu', nome: 'Legislação do MPU', icon: ClipboardList },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
    ]
  },
  administrativas: {
    id: 'administrativas',
    nome: 'Carreiras Administrativas',
    descricao: 'TRE, TRF, INSS, IBGE, Correios, TCU, CGU',
    cor: '#713f12',
    corSecundaria: '#f59e0b',
    imagem: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    cargos: [
      {
        id: 'tecnico-inss',
        nome: 'INSS - Técnico do Seguro Social',
        salario: 'R$ 6.000,00 a R$ 8.500,00',
        escolaridade: 'Nível Médio',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'legislacao-previdenciaria', nome: 'Legislação Previdenciária', icon: Shield },
          { id: 'etica-servico-publico', nome: 'Ética no Serviço Público', icon: Heart },
        ]
      },
      {
        id: 'analista-inss',
        nome: 'INSS - Analista do Seguro Social',
        salario: 'R$ 8.500,00 a R$ 13.000,00',
        escolaridade: 'Nível Superior (Direito, Serviço Social ou Administração)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'legislacao-previdenciaria', nome: 'Legislação Previdenciária', icon: Shield },
          { id: 'direito-previdenciario', nome: 'Direito Previdenciário', icon: Gavel },
          { id: 'servico-social', nome: 'Serviço Social (para Assistente Social)', icon: Users },
        ]
      },
      {
        id: 'tecnico-tre',
        nome: 'TRE - Técnico Judiciário',
        salario: 'R$ 8.500,00 a R$ 9.800,00',
        escolaridade: 'Nível Médio',
        banca: 'FCC / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-eleitoral', nome: 'Direito Eleitoral', icon: Target },
        ]
      },
      {
        id: 'analista-tre',
        nome: 'TRE - Analista Judiciário',
        salario: 'R$ 13.000,00 a R$ 16.000,00',
        escolaridade: 'Nível Superior (Direito ou área específica)',
        banca: 'FCC / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-eleitoral', nome: 'Direito Eleitoral', icon: Target },
          { id: 'direito-processual-penal', nome: 'Direito Processual Penal', icon: Gavel },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'agente-correios',
        nome: 'Correios - Agente de Correios (Carteiro)',
        salario: 'R$ 2.500,00 a R$ 3.672,00',
        escolaridade: 'Nível Médio',
        banca: 'IBFC / IADES',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'conhecimentos-gerais', nome: 'Conhecimentos Gerais e Atualidades', icon: Globe },
          { id: 'conhecimentos-correios', nome: 'Conhecimentos sobre Correios', icon: Building },
        ]
      },
      {
        id: 'analista-correios',
        nome: 'Correios - Analista de Correios',
        salario: 'R$ 6.500,00 a R$ 8.500,00',
        escolaridade: 'Nível Superior (áreas específicas)',
        banca: 'IBFC / IADES',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'conhecimentos-especificos-correios', nome: 'Conhecimentos Específicos da Área', icon: Brain },
          { id: 'conhecimentos-gerais', nome: 'Conhecimentos Gerais', icon: BookOpen },
        ]
      },
      {
        id: 'recenseador-ibge',
        nome: 'IBGE - Recenseador',
        salario: 'R$ 2.100,00 (temporário)',
        escolaridade: 'Nível Fundamental',
        banca: 'FGV / IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'conhecimentos-gerais', nome: 'Conhecimentos Gerais', icon: Globe },
          { id: 'etica-servico-publico', nome: 'Ética no Serviço Público', icon: Heart },
        ]
      },
      {
        id: 'agente-ibge',
        nome: 'IBGE - Agente Censitário',
        salario: 'R$ 2.500,00 a R$ 3.100,00 (temporário)',
        escolaridade: 'Nível Médio',
        banca: 'FGV / IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'conhecimentos-gerais', nome: 'Conhecimentos Gerais', icon: BookOpen },
        ]
      },
      {
        id: 'tecnico-tcu',
        nome: 'TCU - Técnico de Controle Externo',
        salario: 'R$ 12.537,00 a R$ 18.500,00',
        escolaridade: 'Nível Médio',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-externo', nome: 'Controle Externo', icon: ClipboardList },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
        ]
      },
      {
        id: 'auditor-tcu',
        nome: 'TCU - Auditor Federal de Controle Externo',
        salario: 'R$ 21.947,00 a R$ 33.689,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Língua Inglesa', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-externo', nome: 'Controle Externo', icon: ClipboardList },
          { id: 'direito-financeiro', nome: 'Direito Financeiro', icon: Calculator },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
          { id: 'auditoria-governamental', nome: 'Auditoria Governamental', icon: Target },
        ]
      },
      {
        id: 'analista-cgu',
        nome: 'CGU - Analista de Finanças e Controle',
        salario: 'R$ 18.500,00 a R$ 23.000,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Língua Inglesa', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-interno', nome: 'Controle Interno', icon: Shield },
          { id: 'auditoria-governamental', nome: 'Auditoria Governamental', icon: Target },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
        ]
      },
      {
        id: 'tecnico-trf',
        nome: 'TRF - Técnico Judiciário',
        salario: 'R$ 8.500,00 a R$ 9.800,00',
        escolaridade: 'Nível Médio',
        banca: 'FCC / CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
        ]
      },
    ]
  },
  educacao: {
    id: 'educacao',
    nome: 'Carreiras de Educação',
    descricao: 'Professor, Pedagogo, Coordenador, Técnico Educacional',
    cor: '#15803d',
    corSecundaria: '#22c55e',
    imagem: 'https://cdn-icons-png.flaticon.com/512/3976/3976625.png',
    cargos: [
      {
        id: 'professor-educacao-basica',
        nome: 'Professor de Educação Básica (Estadual/Municipal)',
        salario: 'R$ 3.000,00 a R$ 7.000,00 (varia por estado/município)',
        escolaridade: 'Licenciatura na área específica',
        banca: 'Diversas (FCC, VUNESP, IBFC, Institutos locais)',
        materias: [
          { id: 'conhecimentos-pedagogicos', nome: 'Conhecimentos Pedagógicos', icon: BookOpen },
          { id: 'didatica', nome: 'Didática', icon: Users },
          { id: 'legislacao-educacional', nome: 'Legislação Educacional (LDB, BNCC)', icon: Scale },
          { id: 'psicologia-educacao', nome: 'Psicologia da Educação', icon: Brain },
          { id: 'metodologias-ensino', nome: 'Metodologias de Ensino', icon: Target },
          { id: 'avaliacao-educacional', nome: 'Avaliação Educacional', icon: ClipboardList },
          { id: 'tecnologias-educacao', nome: 'Tecnologias na Educação', icon: Globe },
          { id: 'conhecimentos-especificos-disciplina', nome: 'Conhecimentos Específicos da Disciplina', icon: BookOpen },
        ]
      },
      {
        id: 'professor-ebtt',
        nome: 'Professor EBTT (Institutos Federais)',
        salario: 'R$ 4.472,64 a R$ 10.481,64',
        escolaridade: 'Graduação + Especialização/Mestrado (preferencial)',
        banca: 'IF próprio ou CEBRASPE',
        materias: [
          { id: 'conhecimentos-pedagogicos', nome: 'Conhecimentos Pedagógicos', icon: BookOpen },
          { id: 'didatica', nome: 'Didática', icon: Users },
          { id: 'legislacao-educacional', nome: 'Legislação Educacional', icon: Scale },
          { id: 'legislacao-ifes', nome: 'Legislação dos Institutos Federais', icon: Building },
          { id: 'conhecimentos-especificos-disciplina', nome: 'Conhecimentos Específicos da Área', icon: Brain },
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
        ]
      },
      {
        id: 'professor-magisteio-superior',
        nome: 'Professor de Magistério Superior (Universidades)',
        salario: 'R$ 4.875,18 a R$ 11.171,03',
        escolaridade: 'Mestrado ou Doutorado',
        banca: 'Universidade própria',
        materias: [
          { id: 'conhecimentos-especificos-disciplina', nome: 'Conhecimentos Específicos da Área', icon: Brain },
          { id: 'didatica-ensino-superior', nome: 'Didática do Ensino Superior', icon: Users },
          { id: 'metodologia-pesquisa', nome: 'Metodologia da Pesquisa Científica', icon: Target },
          { id: 'legislacao-ensino-superior', nome: 'Legislação do Ensino Superior', icon: Scale },
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
        ]
      },
      {
        id: 'pedagogo',
        nome: 'Pedagogo Escolar',
        salario: 'R$ 3.000,00 a R$ 6.500,00',
        escolaridade: 'Licenciatura em Pedagogia',
        banca: 'FCC, VUNESP, IBFC, prefeituras',
        materias: [
          { id: 'conhecimentos-pedagogicos', nome: 'Conhecimentos Pedagógicos', icon: BookOpen },
          { id: 'didatica', nome: 'Didática', icon: Users },
          { id: 'psicologia-educacao', nome: 'Psicologia da Educação', icon: Brain },
          { id: 'legislacao-educacional', nome: 'Legislação Educacional', icon: Scale },
          { id: 'gestao-escolar', nome: 'Gestão Escolar', icon: Building },
          { id: 'curriculo-escolar', nome: 'Currículo e Planejamento', icon: ClipboardList },
          { id: 'educacao-inclusiva', nome: 'Educação Inclusiva', icon: Heart },
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
        ]
      },
      {
        id: 'tecnico-assuntos-educacionais',
        nome: 'Técnico em Assuntos Educacionais',
        salario: 'R$ 4.556,92',
        escolaridade: 'Licenciatura ou Bacharelado em Pedagogia',
        banca: 'CEBRASPE, Universidades',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'legislacao-educacional', nome: 'Legislação Educacional', icon: Scale },
          { id: 'conhecimentos-pedagogicos', nome: 'Conhecimentos Pedagógicos', icon: BookOpen },
          { id: 'gestao-educacional', nome: 'Gestão Educacional', icon: Target },
          { id: 'planejamento-educacional', nome: 'Planejamento Educacional', icon: ClipboardList },
        ]
      },
      {
        id: 'coordenador-pedagogico',
        nome: 'Coordenador Pedagógico',
        salario: 'R$ 3.500,00 a R$ 7.500,00',
        escolaridade: 'Licenciatura em Pedagogia + Experiência',
        banca: 'Prefeituras, estados',
        materias: [
          { id: 'conhecimentos-pedagogicos', nome: 'Conhecimentos Pedagógicos', icon: BookOpen },
          { id: 'gestao-escolar', nome: 'Gestão Escolar', icon: Building },
          { id: 'legislacao-educacional', nome: 'Legislação Educacional', icon: Scale },
          { id: 'coordenacao-pedagogica', nome: 'Coordenação Pedagógica', icon: Users },
          { id: 'curriculo-escolar', nome: 'Currículo Escolar', icon: ClipboardList },
          { id: 'avaliacao-institucional', nome: 'Avaliação Institucional', icon: Target },
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
        ]
      },
      {
        id: 'orientador-educacional',
        nome: 'Orientador Educacional',
        salario: 'R$ 3.200,00 a R$ 6.800,00',
        escolaridade: 'Licenciatura em Pedagogia',
        banca: 'Prefeituras, estados',
        materias: [
          { id: 'orientacao-educacional', nome: 'Orientação Educacional', icon: Heart },
          { id: 'psicologia-educacao', nome: 'Psicologia da Educação', icon: Brain },
          { id: 'conhecimentos-pedagogicos', nome: 'Conhecimentos Pedagógicos', icon: BookOpen },
          { id: 'legislacao-educacional', nome: 'Legislação Educacional (ECA, LDB)', icon: Scale },
          { id: 'etica-educacao', nome: 'Ética na Educação', icon: Heart },
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
        ]
      },
    ]
  },
  saude: {
    id: 'saude',
    nome: 'Carreiras de Saúde',
    descricao: 'Enfermagem, SUS, Técnicos de Saúde, ACS',
    cor: '#b91c1c',
    corSecundaria: '#ef4444',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2913/2913133.png',
    cargos: [
      {
        id: 'enfermeiro',
        nome: 'Enfermeiro (Hospitais Públicos, SUS)',
        salario: 'R$ 4.500,00 a R$ 9.500,00',
        escolaridade: 'Nível Superior em Enfermagem + COREN',
        banca: 'FCC, VUNESP, IBFC, IADES, Prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'enfermagem-clinica', nome: 'Enfermagem Clínica', icon: Shield },
          { id: 'enfermagem-cirurgica', nome: 'Enfermagem Cirúrgica', icon: Target },
          { id: 'saude-crianca-adolescente', nome: 'Saúde da Criança e Adolescente', icon: Users },
          { id: 'enfermagem-obstetrica', nome: 'Enfermagem Obstétrica', icon: Heart },
          { id: 'administracao-enfermagem', nome: 'Administração em Enfermagem', icon: Building },
          { id: 'legislacao-enfermagem', nome: 'Legislação em Enfermagem', icon: Scale },
        ]
      },
      {
        id: 'tecnico-enfermagem',
        nome: 'Técnico de Enfermagem',
        salario: 'R$ 2.000,00 a R$ 4.500,00',
        escolaridade: 'Nível Médio + Curso Técnico + COREN',
        banca: 'Diversas (prefeituras, hospitais)',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'fundamentos-enfermagem', nome: 'Fundamentos de Enfermagem', icon: Shield },
          { id: 'anatomia-fisiologia', nome: 'Anatomia e Fisiologia', icon: Brain },
          { id: 'biosseguranca', nome: 'Biossegurança', icon: AlertTriangle },
          { id: 'etica-enfermagem', nome: 'Ética em Enfermagem', icon: Heart },
        ]
      },
      {
        id: 'agente-comunitario-saude',
        nome: 'Agente Comunitário de Saúde (ACS)',
        salario: 'R$ 2.000,00 a R$ 3.500,00',
        escolaridade: 'Nível Fundamental completo',
        banca: 'Prefeituras, IBFC, IADES',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'saude-familia', nome: 'Estratégia Saúde da Família', icon: Users },
          { id: 'vigilancia-saude', nome: 'Vigilância em Saúde', icon: Target },
          { id: 'doencas-prevalentes', nome: 'Doenças Prevalentes', icon: Shield },
          { id: 'atribuicoes-acs', nome: 'Atribuições do ACS', icon: ClipboardList },
        ]
      },
      {
        id: 'tecnico-radiologia',
        nome: 'Técnico em Radiologia',
        salario: 'R$ 2.500,00 a R$ 5.000,00',
        escolaridade: 'Nível Médio + Curso Técnico + CRTR',
        banca: 'Diversas (hospitais, prefeituras)',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'tecnicas-radiologicas', nome: 'Técnicas Radiológicas', icon: Target },
          { id: 'anatomia-radiologica', nome: 'Anatomia Radiológica', icon: Brain },
          { id: 'protecao-radiologica', nome: 'Proteção Radiológica', icon: Shield },
          { id: 'equipamentos-radiologicos', nome: 'Equipamentos Radiológicos', icon: Globe },
        ]
      },
      {
        id: 'farmaceutico',
        nome: 'Farmacêutico',
        salario: 'R$ 4.000,00 a R$ 8.500,00',
        escolaridade: 'Nível Superior em Farmácia + CRF',
        banca: 'FCC, VUNESP, IBFC, IADES',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'farmacologia', nome: 'Farmacologia', icon: Shield },
          { id: 'farmacotecnica', nome: 'Farmacotécnica', icon: Target },
          { id: 'assistencia-farmaceutica', nome: 'Assistência Farmacêutica', icon: Users },
          { id: 'legislacao-farmaceutica', nome: 'Legislação Farmacêutica', icon: Scale },
          { id: 'farmacia-clinica', nome: 'Farmácia Clínica', icon: Heart },
        ]
      },
      {
        id: 'fisioterapeuta',
        nome: 'Fisioterapeuta',
        salario: 'R$ 3.500,00 a R$ 7.500,00',
        escolaridade: 'Nível Superior em Fisioterapia + CREFITO',
        banca: 'FCC, VUNESP, IBFC, prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'fisioterapia-ortopedica', nome: 'Fisioterapia Ortopédica', icon: Shield },
          { id: 'fisioterapia-neurologica', nome: 'Fisioterapia Neurológica', icon: Brain },
          { id: 'fisioterapia-respiratoria', nome: 'Fisioterapia Respiratória', icon: Target },
          { id: 'reabilitacao', nome: 'Reabilitação Física', icon: Users },
          { id: 'legislacao-fisioterapia', nome: 'Legislação em Fisioterapia', icon: Scale },
        ]
      },
      {
        id: 'nutricionista',
        nome: 'Nutricionista',
        salario: 'R$ 3.500,00 a R$ 7.000,00',
        escolaridade: 'Nível Superior em Nutrição + CRN',
        banca: 'FCC, VUNESP, IBFC, prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'nutricao-clinica', nome: 'Nutrição Clínica', icon: Shield },
          { id: 'nutricao-coletiva', nome: 'Nutrição em Saúde Coletiva', icon: Users },
          { id: 'alimentacao-nutricao', nome: 'Alimentação e Nutrição', icon: Heart },
          { id: 'legislacao-nutricao', nome: 'Legislação em Nutrição', icon: Scale },
          { id: 'seguranca-alimentar', nome: 'Segurança Alimentar', icon: Shield },
        ]
      },
      {
        id: 'psicologo',
        nome: 'Psicólogo',
        salario: 'R$ 3.500,00 a R$ 7.500,00',
        escolaridade: 'Nível Superior em Psicologia + CRP',
        banca: 'FCC, VUNESP, IBFC, prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'sus-saude-publica', nome: 'SUS e Saúde Pública', icon: Heart },
          { id: 'psicologia-clinica', nome: 'Psicologia Clínica', icon: Brain },
          { id: 'psicologia-social', nome: 'Psicologia Social', icon: Users },
          { id: 'saude-mental', nome: 'Saúde Mental', icon: Heart },
          { id: 'politicas-saude-mental', nome: 'Políticas de Saúde Mental', icon: Scale },
          { id: 'codigo-etica-psicologo', nome: 'Código de Ética do Psicólogo', icon: Shield },
        ]
      },
    ]
  },
  tecnologia: {
    id: 'tecnologia',
    nome: 'Carreiras de Tecnologia',
    descricao: 'Analista TI, Desenvolvedor, Segurança, Redes',
    cor: '#1e40af',
    corSecundaria: '#3b82f6',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2920/2920277.png',
    cargos: [
      {
        id: 'analista-ti',
        nome: 'Analista de TI (diversos órgãos)',
        salario: 'R$ 6.000,00 a R$ 12.000,00',
        escolaridade: 'Nível Superior em TI ou áreas afins',
        banca: 'CEBRASPE, FCC, FGV, IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'algoritmos-estruturas-dados', nome: 'Algoritmos e Estruturas de Dados', icon: Target },
          { id: 'banco-dados', nome: 'Banco de Dados', icon: Building },
          { id: 'redes-computadores', nome: 'Redes de Computadores', icon: Globe },
          { id: 'seguranca-informacao', nome: 'Segurança da Informação', icon: Shield },
          { id: 'sistemas-operacionais', nome: 'Sistemas Operacionais', icon: Calculator },
          { id: 'engenharia-software', nome: 'Engenharia de Software', icon: ClipboardList },
        ]
      },
      {
        id: 'analista-sistemas',
        nome: 'Analista de Sistemas',
        salario: 'R$ 6.500,00 a R$ 13.000,00',
        escolaridade: 'Nível Superior em Sistemas de Informação, Ciência da Computação',
        banca: 'CEBRASPE, FCC, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'analise-sistemas', nome: 'Análise de Sistemas', icon: Target },
          { id: 'engenharia-software', nome: 'Engenharia de Software', icon: ClipboardList },
          { id: 'banco-dados', nome: 'Banco de Dados', icon: Building },
          { id: 'uml-modelagem', nome: 'UML e Modelagem', icon: FileText },
          { id: 'programacao-orientada-objetos', nome: 'Programação Orientada a Objetos', icon: Brain },
          { id: 'arquitetura-software', nome: 'Arquitetura de Software', icon: Building },
        ]
      },
      {
        id: 'desenvolvedor',
        nome: 'Desenvolvedor (Frontend/Backend)',
        salario: 'R$ 5.500,00 a R$ 11.000,00',
        escolaridade: 'Nível Superior em TI ou áreas afins',
        banca: 'CEBRASPE, FCC, órgãos públicos',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'programacao-web', nome: 'Desenvolvimento Web', icon: Globe },
          { id: 'javascript-frameworks', nome: 'JavaScript e Frameworks', icon: Target },
          { id: 'linguagens-programacao', nome: 'Linguagens de Programação', icon: FileText },
          { id: 'banco-dados', nome: 'Banco de Dados', icon: Building },
          { id: 'git-versionamento', nome: 'Git e Versionamento', icon: ClipboardList },
          { id: 'apis-rest', nome: 'APIs e REST', icon: Globe },
        ]
      },
      {
        id: 'analista-seguranca',
        nome: 'Analista de Segurança da Informação',
        salario: 'R$ 7.000,00 a R$ 15.000,00',
        escolaridade: 'Nível Superior em TI + Certificações (desejável)',
        banca: 'CEBRASPE, FCC, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'seguranca-informacao', nome: 'Segurança da Informação', icon: Shield },
          { id: 'criptografia', nome: 'Criptografia', icon: Target },
          { id: 'gestao-riscos', nome: 'Gestão de Riscos', icon: AlertTriangle },
          { id: 'normas-seguranca', nome: 'Normas de Segurança (ISO 27001)', icon: Scale },
          { id: 'pentest-ethical-hacking', nome: 'Pentest e Ethical Hacking', icon: Shield },
          { id: 'lgpd', nome: 'LGPD - Lei Geral Proteção de Dados', icon: Scale },
        ]
      },
      {
        id: 'administrador-redes',
        nome: 'Administrador de Redes',
        salario: 'R$ 5.000,00 a R$ 10.000,00',
        escolaridade: 'Nível Superior em Redes de Computadores, TI',
        banca: 'CEBRASPE, FCC, IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'redes-computadores', nome: 'Redes de Computadores', icon: Globe },
          { id: 'protocolos-rede', nome: 'Protocolos de Rede (TCP/IP)', icon: Target },
          { id: 'infraestrutura-ti', nome: 'Infraestrutura de TI', icon: Building },
          { id: 'servidores-linux-windows', nome: 'Servidores Linux e Windows', icon: Calculator },
          { id: 'seguranca-redes', nome: 'Segurança de Redes', icon: Shield },
          { id: 'monitoramento-redes', nome: 'Monitoramento de Redes', icon: Target },
        ]
      },
      {
        id: 'tecnico-ti',
        nome: 'Técnico de TI / Suporte Técnico',
        salario: 'R$ 3.000,00 a R$ 6.000,00',
        escolaridade: 'Nível Médio + Curso Técnico ou Superior em TI',
        banca: 'Diversas (órgãos públicos)',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'hardware-manutencao', nome: 'Hardware e Manutenção', icon: Target },
          { id: 'sistemas-operacionais', nome: 'Sistemas Operacionais', icon: Calculator },
          { id: 'redes-basico', nome: 'Redes de Computadores Básico', icon: Globe },
          { id: 'suporte-helpdesk', nome: 'Suporte e Helpdesk', icon: Users },
        ]
      },
      {
        id: 'analista-dados',
        nome: 'Analista de Dados / Business Intelligence',
        salario: 'R$ 6.500,00 a R$ 13.000,00',
        escolaridade: 'Nível Superior em TI, Estatística, áreas afins',
        banca: 'CEBRASPE, FCC, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'estatistica', nome: 'Estatística', icon: Calculator },
          { id: 'banco-dados', nome: 'Banco de Dados e SQL', icon: Building },
          { id: 'business-intelligence', nome: 'Business Intelligence', icon: Target },
          { id: 'data-visualization', nome: 'Visualização de Dados', icon: Globe },
          { id: 'python-r', nome: 'Python e R para Análise de Dados', icon: Brain },
          { id: 'machine-learning', nome: 'Machine Learning (básico)', icon: Target },
        ]
      },
      {
        id: 'gestor-ti',
        nome: 'Gestor de TI / Coordenador de TI',
        salario: 'R$ 8.000,00 a R$ 16.000,00',
        escolaridade: 'Nível Superior em TI + Experiência',
        banca: 'CEBRASPE, FCC, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'gestao-ti', nome: 'Gestão de TI', icon: Building },
          { id: 'governanca-ti', nome: 'Governança de TI (COBIT)', icon: Scale },
          { id: 'itil', nome: 'ITIL - Gerenciamento de Serviços', icon: ClipboardList },
          { id: 'gestao-projetos', nome: 'Gestão de Projetos', icon: Target },
          { id: 'seguranca-informacao', nome: 'Segurança da Informação', icon: Shield },
          { id: 'contratos-ti', nome: 'Contratos e Licitações de TI', icon: FileText },
        ]
      },
    ]
  },
  segurancaPublica: {
    id: 'segurancaPublica',
    nome: 'Segurança Pública',
    descricao: 'Bombeiro Militar, Guarda Municipal, Agente de Trânsito',
    cor: '#991b1b',
    corSecundaria: '#dc2626',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2913/2913145.png',
    cargos: [
      {
        id: 'bombeiro-militar',
        nome: 'Bombeiro Militar (Soldado)',
        salario: 'R$ 3.500,00 a R$ 7.000,00 (varia por estado)',
        escolaridade: 'Nível Médio completo',
        banca: 'IBFC, VUNESP, Institutos próprios',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'combate-incendio', nome: 'Combate a Incêndio', icon: AlertTriangle },
          { id: 'salvamento-resgate', nome: 'Salvamento e Resgate', icon: Heart },
          { id: 'primeiros-socorros', nome: 'Primeiros Socorros', icon: Heart },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'legislacao-bombeiros', nome: 'Legislação de Bombeiros', icon: Shield },
        ]
      },
      {
        id: 'bombeiro-oficial',
        nome: 'Bombeiro Militar (Oficial)',
        salario: 'R$ 8.000,00 a R$ 15.000,00 (varia por estado)',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'VUNESP, Institutos próprios',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'combate-incendio', nome: 'Combate a Incêndio', icon: AlertTriangle },
          { id: 'salvamento-resgate', nome: 'Salvamento e Resgate', icon: Heart },
          { id: 'gestao-emergencias', nome: 'Gestão de Emergências', icon: Target },
          { id: 'legislacao-bombeiros', nome: 'Legislação de Bombeiros', icon: Shield },
        ]
      },
      {
        id: 'guarda-municipal',
        nome: 'Guarda Municipal',
        salario: 'R$ 2.500,00 a R$ 5.500,00 (varia por município)',
        escolaridade: 'Nível Médio completo',
        banca: 'IBFC, VUNESP, FCC, Prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direito-penal', nome: 'Direito Penal', icon: Gavel },
          { id: 'direitos-humanos', nome: 'Direitos Humanos', icon: Heart },
          { id: 'legislacao-guarda-municipal', nome: 'Legislação da Guarda Municipal', icon: Shield },
          { id: 'defesa-pessoal', nome: 'Defesa Pessoal e Armamento', icon: Shield },
        ]
      },
      {
        id: 'agente-transito',
        nome: 'Agente de Trânsito',
        salario: 'R$ 2.200,00 a R$ 4.500,00 (varia por município)',
        escolaridade: 'Nível Médio completo',
        banca: 'IBFC, VUNESP, Prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'codigo-transito-brasileiro', nome: 'Código de Trânsito Brasileiro', icon: AlertTriangle },
          { id: 'legislacao-transito', nome: 'Legislação de Trânsito', icon: Scale },
          { id: 'sinalizacao-viaria', nome: 'Sinalização Viária', icon: Target },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'nocoes-primeiros-socorros', nome: 'Noções de Primeiros Socorros', icon: Heart },
        ]
      },
      {
        id: 'inspetor-transito',
        nome: 'Inspetor de Trânsito',
        salario: 'R$ 3.000,00 a R$ 6.000,00 (varia por município)',
        escolaridade: 'Nível Médio completo',
        banca: 'IBFC, VUNESP, Prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'codigo-transito-brasileiro', nome: 'Código de Trânsito Brasileiro', icon: AlertTriangle },
          { id: 'legislacao-transito', nome: 'Legislação de Trânsito', icon: Scale },
          { id: 'fiscalizacao-transito', nome: 'Fiscalização de Trânsito', icon: Target },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'direcao-defensiva', nome: 'Direção Defensiva', icon: Shield },
        ]
      },
      {
        id: 'vigilante-municipal',
        nome: 'Vigilante Municipal / Patrimonial',
        salario: 'R$ 1.800,00 a R$ 3.500,00',
        escolaridade: 'Nível Fundamental ou Médio',
        banca: 'Prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'conhecimentos-gerais', nome: 'Conhecimentos Gerais', icon: Globe },
          { id: 'vigilancia-patrimonial', nome: 'Vigilância Patrimonial', icon: Shield },
          { id: 'nocoes-seguranca', nome: 'Noções de Segurança', icon: AlertTriangle },
          { id: 'nocoes-primeiros-socorros', nome: 'Noções de Primeiros Socorros', icon: Heart },
        ]
      },
    ]
  },
  fundamentais: {
    id: 'fundamentais',
    nome: 'Matérias Fundamentais',
    descricao: 'Conteúdo básico para concursos de nível fundamental e médio',
    cor: '#0f766e',
    corSecundaria: '#14b8a6',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2232/2232688.png',
    cargos: [
      {
        id: 'portugues-basico',
        nome: 'Português Básico',
        salario: 'Matéria essencial para TODOS os concursos',
        escolaridade: 'Nível Fundamental e Médio',
        banca: 'Todas as bancas',
        materias: [
          { id: 'interpretacao-texto', nome: 'Interpretação de Texto', icon: FileText },
          { id: 'gramatica-basica', nome: 'Gramática Básica', icon: BookOpen },
          { id: 'ortografia', nome: 'Ortografia', icon: FileText },
          { id: 'pontuacao', nome: 'Pontuação', icon: Target },
          { id: 'concordancia', nome: 'Concordância Verbal e Nominal', icon: BookOpen },
          { id: 'regencia', nome: 'Regência Verbal e Nominal', icon: Target },
          { id: 'crase', nome: 'Crase', icon: AlertTriangle },
          { id: 'pronomes', nome: 'Pronomes', icon: Users },
        ]
      },
      {
        id: 'matematica-basica',
        nome: 'Matemática Básica',
        salario: 'Matéria essencial para TODOS os concursos',
        escolaridade: 'Nível Fundamental e Médio',
        banca: 'Todas as bancas',
        materias: [
          { id: 'operacoes-basicas', nome: 'Operações Básicas (+, -, ×, ÷)', icon: Calculator },
          { id: 'fracao-decimal', nome: 'Frações e Decimais', icon: Calculator },
          { id: 'porcentagem', nome: 'Porcentagem', icon: Target },
          { id: 'regra-tres', nome: 'Regra de Três Simples e Composta', icon: Brain },
          { id: 'razao-proporcao', nome: 'Razão e Proporção', icon: Target },
          { id: 'juros-simples', nome: 'Juros Simples', icon: Calculator },
          { id: 'equacoes', nome: 'Equações do 1º Grau', icon: Brain },
          { id: 'geometria-basica', nome: 'Geometria Básica (Área e Perímetro)', icon: Target },
        ]
      },
      {
        id: 'raciocinio-logico-basico',
        nome: 'Raciocínio Lógico Básico',
        salario: 'Muito cobrado em concursos',
        escolaridade: 'Nível Fundamental e Médio',
        banca: 'CEBRASPE, FCC, FGV, VUNESP',
        materias: [
          { id: 'logica-sequencias', nome: 'Lógica e Sequências', icon: Brain },
          { id: 'verdades-mentiras', nome: 'Verdades e Mentiras', icon: Target },
          { id: 'logica-proposicoes', nome: 'Proposições Lógicas', icon: Brain },
          { id: 'raciocinio-matematico', nome: 'Raciocínio Matemático', icon: Calculator },
          { id: 'problemas-logicos', nome: 'Problemas Lógicos', icon: Target },
        ]
      },
      {
        id: 'informatica-basica',
        nome: 'Informática Básica',
        salario: 'Muito cobrado em concursos',
        escolaridade: 'Nível Fundamental e Médio',
        banca: 'Todas as bancas',
        materias: [
          { id: 'windows-basico', nome: 'Windows Básico', icon: Globe },
          { id: 'word-basico', nome: 'Microsoft Word Básico', icon: FileText },
          { id: 'excel-basico', nome: 'Microsoft Excel Básico', icon: Calculator },
          { id: 'internet-basico', nome: 'Internet e Navegadores', icon: Globe },
          { id: 'email-basico', nome: 'E-mail (Outlook, Gmail)', icon: FileText },
          { id: 'seguranca-basica', nome: 'Segurança da Informação Básica', icon: Shield },
        ]
      },
      {
        id: 'conhecimentos-gerais-basico',
        nome: 'Conhecimentos Gerais e Atualidades',
        salario: 'Cobrado em muitos concursos',
        escolaridade: 'Nível Fundamental e Médio',
        banca: 'Diversas bancas',
        materias: [
          { id: 'atualidades-brasil', nome: 'Atualidades do Brasil', icon: Globe },
          { id: 'atualidades-mundo', nome: 'Atualidades do Mundo', icon: Globe },
          { id: 'politica-basica', nome: 'Política Brasileira (básico)', icon: Building },
          { id: 'geografia-brasil', nome: 'Geografia do Brasil', icon: Globe },
          { id: 'historia-brasil', nome: 'História do Brasil', icon: BookOpen },
        ]
      },
      {
        id: 'nocoes-administracao',
        nome: 'Noções de Administração Pública',
        salario: 'Para cargos administrativos básicos',
        escolaridade: 'Nível Fundamental e Médio',
        banca: 'Diversas bancas',
        materias: [
          { id: 'administracao-publica-basica', nome: 'Administração Pública Básica', icon: Building },
          { id: 'atendimento-publico', nome: 'Atendimento ao Público', icon: Users },
          { id: 'etica-servico-publico', nome: 'Ética no Serviço Público', icon: Heart },
          { id: 'nocoes-protocolo', nome: 'Noções de Protocolo e Arquivo', icon: FileText },
        ]
      },
      {
        id: 'redacao-basica',
        nome: 'Redação e Produção de Texto',
        salario: 'Pode ser exigido em algumas provas',
        escolaridade: 'Nível Fundamental e Médio',
        banca: 'Diversas bancas',
        materias: [
          { id: 'tipos-textuais', nome: 'Tipos Textuais (Narrativo, Descritivo)', icon: FileText },
          { id: 'coesao-coerencia', nome: 'Coesão e Coerência', icon: Target },
          { id: 'redacao-oficial', nome: 'Redação Oficial Básica', icon: FileText },
          { id: 'estrutura-texto', nome: 'Estrutura do Texto', icon: BookOpen },
        ]
      },
    ]
  },
  engenharia: {
    id: 'engenharia',
    nome: 'Carreiras em Engenharia',
    descricao: 'Engenheiro Civil, Elétrico, Mecânico, Ambiental, Arquiteto',
    cor: '#ea580c',
    corSecundaria: '#fb923c',
    imagem: 'https://cdn-icons-png.flaticon.com/512/3079/3079177.png',
    cargos: [
      {
        id: 'engenheiro-civil',
        nome: 'Engenheiro Civil',
        salario: 'R$ 8.000,00 a R$ 16.000,00',
        escolaridade: 'Nível Superior em Engenharia Civil + CREA',
        banca: 'CEBRASPE, FCC, FGV, VUNESP',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'resistencia-materiais', nome: 'Resistência dos Materiais', icon: Shield },
          { id: 'mecanica-solos', nome: 'Mecânica dos Solos', icon: Target },
          { id: 'estruturas', nome: 'Análise de Estruturas', icon: Building },
          { id: 'materiais-construcao', nome: 'Materiais de Construção', icon: Target },
          { id: 'hidraulica', nome: 'Hidráulica', icon: Globe },
          { id: 'construcao-civil', nome: 'Construção Civil', icon: Building },
          { id: 'topografia', nome: 'Topografia', icon: Globe },
        ]
      },
      {
        id: 'engenheiro-eletrico',
        nome: 'Engenheiro Eletricista/Eletrônico',
        salario: 'R$ 8.000,00 a R$ 16.000,00',
        escolaridade: 'Nível Superior em Engenharia Elétrica + CREA',
        banca: 'CEBRASPE, FCC, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'circuitos-eletricos', nome: 'Circuitos Elétricos', icon: Target },
          { id: 'eletronica', nome: 'Eletrônica', icon: Globe },
          { id: 'instalacoes-eletricas', nome: 'Instalações Elétricas', icon: Building },
          { id: 'maquinas-eletricas', nome: 'Máquinas Elétricas', icon: Target },
          { id: 'sistemas-potencia', nome: 'Sistemas de Potência', icon: Shield },
          { id: 'automacao', nome: 'Automação e Controle', icon: Brain },
        ]
      },
      {
        id: 'engenheiro-mecanico',
        nome: 'Engenheiro Mecânico',
        salario: 'R$ 7.500,00 a R$ 15.000,00',
        escolaridade: 'Nível Superior em Engenharia Mecânica + CREA',
        banca: 'CEBRASPE, FCC, órgãos públicos',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'termodinamica', nome: 'Termodinâmica', icon: Target },
          { id: 'mecanica-fluidos', nome: 'Mecânica dos Fluidos', icon: Globe },
          { id: 'resistencia-materiais', nome: 'Resistência dos Materiais', icon: Shield },
          { id: 'elementos-maquinas', nome: 'Elementos de Máquinas', icon: Target },
          { id: 'processos-fabricacao', nome: 'Processos de Fabricação', icon: Building },
          { id: 'manutencao', nome: 'Manutenção Mecânica', icon: Target },
        ]
      },
      {
        id: 'engenheiro-ambiental',
        nome: 'Engenheiro Ambiental/Sanitarista',
        salario: 'R$ 7.000,00 a R$ 14.000,00',
        escolaridade: 'Nível Superior em Engenharia Ambiental/Sanitária + CREA',
        banca: 'CEBRASPE, FCC, IBAMA, ICMBio',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'saneamento-basico', nome: 'Saneamento Básico', icon: Globe },
          { id: 'tratamento-agua', nome: 'Tratamento de Água e Esgoto', icon: Target },
          { id: 'gestao-residuos', nome: 'Gestão de Resíduos Sólidos', icon: AlertTriangle },
          { id: 'controle-poluicao', nome: 'Controle de Poluição', icon: Shield },
          { id: 'legislacao-ambiental', nome: 'Legislação Ambiental', icon: Scale },
          { id: 'avaliacao-impacto', nome: 'Avaliação de Impacto Ambiental', icon: Target },
        ]
      },
      {
        id: 'arquiteto',
        nome: 'Arquiteto e Urbanista',
        salario: 'R$ 7.000,00 a R$ 14.000,00',
        escolaridade: 'Nível Superior em Arquitetura + CAU',
        banca: 'CEBRASPE, FCC, FGV, prefeituras',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'projeto-arquitetonico', nome: 'Projeto Arquitetônico', icon: FileText },
          { id: 'urbanismo', nome: 'Urbanismo e Planejamento Urbano', icon: Building },
          { id: 'historia-arquitetura', nome: 'História da Arquitetura', icon: BookOpen },
          { id: 'legislacao-urbanistica', nome: 'Legislação Urbanística', icon: Scale },
          { id: 'conforto-ambiental', nome: 'Conforto Ambiental', icon: Heart },
          { id: 'autocad', nome: 'AutoCAD e Desenho Técnico', icon: Target },
        ]
      },
      {
        id: 'tecnico-edificacoes',
        nome: 'Técnico em Edificações',
        salario: 'R$ 3.500,00 a R$ 7.000,00',
        escolaridade: 'Nível Médio + Curso Técnico',
        banca: 'Diversas (prefeituras, órgãos)',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'desenho-tecnico', nome: 'Desenho Técnico', icon: FileText },
          { id: 'materiais-construcao', nome: 'Materiais de Construção', icon: Target },
          { id: 'construcao-civil', nome: 'Construção Civil', icon: Building },
          { id: 'topografia', nome: 'Topografia', icon: Globe },
          { id: 'instalacoes-prediais', nome: 'Instalações Prediais', icon: Building },
          { id: 'orcamento-obra', nome: 'Orçamento de Obra', icon: Calculator },
        ]
      },
      {
        id: 'engenheiro-seguranca',
        nome: 'Engenheiro de Segurança do Trabalho',
        salario: 'R$ 8.000,00 a R$ 15.000,00',
        escolaridade: 'Engenharia + Especialização em Segurança',
        banca: 'Diversas bancas',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'seguranca-trabalho', nome: 'Segurança do Trabalho', icon: Shield },
          { id: 'normas-regulamentadoras', nome: 'Normas Regulamentadoras (NRs)', icon: Scale },
          { id: 'higiene-ocupacional', nome: 'Higiene Ocupacional', icon: Heart },
          { id: 'ergonomia', nome: 'Ergonomia', icon: Users },
          { id: 'prevencao-combate-incendio', nome: 'Prevenção e Combate a Incêndio', icon: AlertTriangle },
          { id: 'legislacao-trabalhista', nome: 'Legislação Trabalhista', icon: Scale },
        ]
      },
    ]
  },
  correios: {
    id: 'correios',
    nome: 'Correios e Logística',
    descricao: 'Carteiro, Atendente, Operador, Analista dos Correios',
    cor: '#1e3a8a',
    corSecundaria: '#3b82f6',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2933/2933245.png',
    cargos: [
      {
        id: 'carteiro',
        nome: 'Carteiro / Agente de Correios',
        salario: 'R$ 2.400,00 a R$ 3.500,00 + benefícios',
        escolaridade: 'Nível Médio completo + CNH categoria AB',
        banca: 'IADES, IBFC, Instituto AOCP',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'conhecimentos-gerais', nome: 'Conhecimentos Gerais', icon: Globe },
          { id: 'atualidades', nome: 'Atualidades', icon: Globe },
          { id: 'codigo-postais', nome: 'Código de Endereçamento Postal (CEP)', icon: Target },
          { id: 'servicos-correios', nome: 'Serviços dos Correios', icon: Building },
          { id: 'atendimento-cliente', nome: 'Atendimento ao Cliente', icon: Users },
        ]
      },
      {
        id: 'atendente-comercial',
        nome: 'Atendente Comercial',
        salario: 'R$ 2.200,00 a R$ 3.200,00 + benefícios',
        escolaridade: 'Nível Médio completo',
        banca: 'IADES, IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'atendimento-cliente', nome: 'Atendimento ao Cliente', icon: Users },
          { id: 'servicos-correios', nome: 'Serviços dos Correios', icon: Building },
          { id: 'vendas-tecnicas', nome: 'Técnicas de Vendas', icon: Target },
        ]
      },
      {
        id: 'operador-triagem',
        nome: 'Operador de Triagem e Transbordo',
        salario: 'R$ 2.100,00 a R$ 3.000,00 + benefícios',
        escolaridade: 'Nível Fundamental completo',
        banca: 'IADES, IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'operacoes-logisticas', nome: 'Operações Logísticas', icon: Target },
          { id: 'codigo-postais', nome: 'Código de Endereçamento Postal', icon: Target },
          { id: 'nocoes-seguranca', nome: 'Noções de Segurança', icon: Shield },
        ]
      },
      {
        id: 'analista-correios',
        nome: 'Analista de Correios (diversas áreas)',
        salario: 'R$ 6.500,00 a R$ 9.000,00 + benefícios',
        escolaridade: 'Nível Superior (conforme área)',
        banca: 'IADES, IBFC, CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Scale },
          { id: 'administracao-geral', nome: 'Administração Geral', icon: Building },
          { id: 'gestao-pessoas', nome: 'Gestão de Pessoas', icon: Users },
          { id: 'conhecimentos-especificos', nome: 'Conhecimentos Específicos da Área', icon: Target },
        ]
      },
      {
        id: 'motorista-correios',
        nome: 'Motorista',
        salario: 'R$ 2.500,00 a R$ 3.800,00 + benefícios',
        escolaridade: 'Nível Fundamental/Médio + CNH categoria D',
        banca: 'IADES, IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'codigo-transito-brasileiro', nome: 'Código de Trânsito Brasileiro', icon: AlertTriangle },
          { id: 'direcao-defensiva', nome: 'Direção Defensiva', icon: Shield },
          { id: 'primeiros-socorros', nome: 'Primeiros Socorros', icon: Heart },
          { id: 'mecanica-basica', nome: 'Mecânica Básica', icon: Target },
        ]
      },
      {
        id: 'engenheiro-logistica',
        nome: 'Engenheiro de Logística / Analista de Logística',
        salario: 'R$ 7.000,00 a R$ 12.000,00',
        escolaridade: 'Nível Superior em Logística, Engenharia, Administração',
        banca: 'CEBRASPE, FCC, IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'gestao-cadeia-suprimentos', nome: 'Gestão da Cadeia de Suprimentos', icon: Target },
          { id: 'logistica-transporte', nome: 'Logística e Transporte', icon: Globe },
          { id: 'armazenagem', nome: 'Armazenagem e Distribuição', icon: Building },
          { id: 'custos-logisticos', nome: 'Custos Logísticos', icon: Calculator },
          { id: 'gestao-estoques', nome: 'Gestão de Estoques', icon: Target },
        ]
      },
    ]
  },
  controle: {
    id: 'controle',
    nome: 'Controle e Fiscalização',
    descricao: 'TCU, TCE, CGU, Controlador, Auditor',
    cor: '#7c2d12',
    corSecundaria: '#d97706',
    imagem: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
    cargos: [
      {
        id: 'auditor-tcu',
        nome: 'Auditor Federal de Controle Externo (TCU)',
        salario: 'R$ 22.000,00 a R$ 24.000,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-externo', nome: 'Controle Externo', icon: Target },
          { id: 'auditoria-governamental', nome: 'Auditoria Governamental', icon: Shield },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
          { id: 'administracao-publica', nome: 'Administração Pública', icon: Building },
        ]
      },
      {
        id: 'auditor-tce',
        nome: 'Auditor de Controle Externo (TCE)',
        salario: 'R$ 15.000,00 a R$ 22.000,00 (varia por estado)',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE, FCC, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-externo', nome: 'Controle Externo', icon: Target },
          { id: 'auditoria-governamental', nome: 'Auditoria Governamental', icon: Shield },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
          { id: 'administracao-publica', nome: 'Administração Pública', icon: Building },
        ]
      },
      {
        id: 'analista-cgu',
        nome: 'Analista de Finanças e Controle (CGU)',
        salario: 'R$ 18.000,00 a R$ 20.000,00',
        escolaridade: 'Nível Superior (qualquer área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-interno', nome: 'Controle Interno', icon: Target },
          { id: 'auditoria-governamental', nome: 'Auditoria Governamental', icon: Shield },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
          { id: 'administracao-financeira', nome: 'Administração Financeira e Orçamentária', icon: Calculator },
        ]
      },
      {
        id: 'auditor-fiscal',
        nome: 'Auditor Fiscal (diversas prefeituras)',
        salario: 'R$ 8.000,00 a R$ 18.000,00 (varia por município)',
        escolaridade: 'Nível Superior (Contábeis, Economia, Administração)',
        banca: 'FCC, VUNESP, FGV, IBFC',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-tributario', nome: 'Direito Tributário', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'contabilidade-geral', nome: 'Contabilidade Geral', icon: Calculator },
          { id: 'auditoria', nome: 'Auditoria', icon: Shield },
          { id: 'legislacao-tributaria-municipal', nome: 'Legislação Tributária Municipal', icon: Scale },
        ]
      },
      {
        id: 'controlador-interno',
        nome: 'Controlador Interno',
        salario: 'R$ 6.000,00 a R$ 12.000,00',
        escolaridade: 'Nível Superior (Contábeis, Direito, Administração)',
        banca: 'Prefeituras, órgãos estaduais',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-interno', nome: 'Controle Interno', icon: Target },
          { id: 'auditoria-governamental', nome: 'Auditoria Governamental', icon: Shield },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
          { id: 'licitacoes-contratos', nome: 'Licitações e Contratos', icon: FileText },
        ]
      },
      {
        id: 'tecnico-tcu',
        nome: 'Técnico Federal de Controle Externo (TCU)',
        salario: 'R$ 12.000,00 a R$ 14.000,00',
        escolaridade: 'Nível Médio completo',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-externo', nome: 'Controle Externo (noções)', icon: Target },
          { id: 'administracao-publica', nome: 'Administração Pública', icon: Building },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'analista-tribunal-contas',
        nome: 'Analista de Tribunal de Contas',
        salario: 'R$ 10.000,00 a R$ 18.000,00 (varia)',
        escolaridade: 'Nível Superior',
        banca: 'CEBRASPE, FCC, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'controle-externo', nome: 'Controle Externo', icon: Target },
          { id: 'contabilidade-publica', nome: 'Contabilidade Pública', icon: Calculator },
          { id: 'administracao-publica', nome: 'Administração Pública', icon: Building },
        ]
      },
    ]
  },
  enem: {
    id: 'enem',
    nome: 'ENEM e Vestibulares',
    descricao: 'Preparação completa para ENEM e principais vestibulares',
    cor: '#4c1d95',
    corSecundaria: '#7c3aed',
    imagem: 'https://cdn-icons-png.flaticon.com/512/3976/3976625.png',
    cargos: [
      {
        id: 'enem-completo',
        nome: 'ENEM - Exame Nacional do Ensino Médio',
        salario: 'Acesso ao ensino superior público e privado (SISU, ProUni, FIES)',
        escolaridade: 'Cursando ou concluído Ensino Médio',
        banca: 'INEP - Ministério da Educação',
        materias: [
          { id: 'redacao-enem', nome: 'Redação (peso alto)', icon: FileText },
          { id: 'linguagens-enem', nome: 'Linguagens, Códigos e suas Tecnologias', icon: BookOpen },
          { id: 'ciencias-humanas-enem', nome: 'Ciências Humanas e suas Tecnologias', icon: Globe },
          { id: 'ciencias-natureza-enem', nome: 'Ciências da Natureza e suas Tecnologias', icon: Target },
          { id: 'matematica-enem', nome: 'Matemática e suas Tecnologias', icon: Calculator },
        ]
      },
      {
        id: 'fuvest',
        nome: 'FUVEST (USP)',
        salario: 'Acesso à Universidade de São Paulo',
        escolaridade: 'Ensino Médio completo',
        banca: 'FUVEST',
        materias: [
          { id: 'portugues', nome: 'Português', icon: FileText },
          { id: 'redacao-vestibular', nome: 'Redação', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'historia-vestibular', nome: 'História', icon: BookOpen },
          { id: 'geografia-vestibular', nome: 'Geografia', icon: Globe },
          { id: 'fisica', nome: 'Física', icon: Target },
          { id: 'quimica', nome: 'Química', icon: Target },
          { id: 'biologia', nome: 'Biologia', icon: Heart },
          { id: 'ingles-espanhol', nome: 'Inglês ou Espanhol', icon: Globe },
        ]
      },
      {
        id: 'vestibulares-federais',
        nome: 'Vestibulares de Universidades Federais',
        salario: 'Acesso às principais universidades federais',
        escolaridade: 'Ensino Médio completo',
        banca: 'Diversas (UFMG, UFRJ, UFPR, etc)',
        materias: [
          { id: 'portugues', nome: 'Português', icon: FileText },
          { id: 'redacao-vestibular', nome: 'Redação', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'fisica', nome: 'Física', icon: Target },
          { id: 'quimica', nome: 'Química', icon: Target },
          { id: 'biologia', nome: 'Biologia', icon: Heart },
          { id: 'historia-vestibular', nome: 'História', icon: BookOpen },
          { id: 'geografia-vestibular', nome: 'Geografia', icon: Globe },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
        ]
      },
      {
        id: 'unicamp',
        nome: 'UNICAMP (Vestibular)',
        salario: 'Acesso à UNICAMP',
        escolaridade: 'Ensino Médio completo',
        banca: 'COMVEST',
        materias: [
          { id: 'portugues-literatura', nome: 'Português e Literatura', icon: FileText },
          { id: 'redacao-vestibular', nome: 'Redação', icon: FileText },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'fisica', nome: 'Física', icon: Target },
          { id: 'quimica', nome: 'Química', icon: Target },
          { id: 'biologia', nome: 'Biologia', icon: Heart },
          { id: 'historia-vestibular', nome: 'História', icon: BookOpen },
          { id: 'geografia-vestibular', nome: 'Geografia', icon: Globe },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
        ]
      },
      {
        id: 'vestibular-medicina',
        nome: 'Vestibular Medicina (preparação específica)',
        salario: 'Curso mais concorrido do Brasil',
        escolaridade: 'Ensino Médio completo',
        banca: 'Diversas',
        materias: [
          { id: 'biologia', nome: 'Biologia (matéria crucial)', icon: Heart },
          { id: 'quimica', nome: 'Química (matéria crucial)', icon: Target },
          { id: 'fisica', nome: 'Física', icon: Target },
          { id: 'matematica', nome: 'Matemática', icon: Calculator },
          { id: 'portugues', nome: 'Português', icon: FileText },
          { id: 'redacao-vestibular', nome: 'Redação', icon: FileText },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
        ]
      },
    ]
  },
  legislativo: {
    id: 'legislativo',
    nome: 'Carreiras Legislativas',
    descricao: 'Câmara, Senado, Assembleias, Câmaras Municipais',
    cor: '#064e3b',
    corSecundaria: '#10b981',
    imagem: 'https://cdn-icons-png.flaticon.com/512/3135/3135791.png',
    cargos: [
      {
        id: 'consultor-legislativo-camara',
        nome: 'Consultor Legislativo (Câmara dos Deputados)',
        salario: 'R$ 25.000,00 a R$ 28.000,00',
        escolaridade: 'Nível Superior + especialização/mestrado na área',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'processo-legislativo', nome: 'Processo Legislativo', icon: FileText },
          { id: 'regimento-interno-camara', nome: 'Regimento Interno da Câmara', icon: BookOpen },
          { id: 'conhecimentos-especificos-area', nome: 'Conhecimentos Específicos da Área', icon: Target },
        ]
      },
      {
        id: 'consultor-legislativo-senado',
        nome: 'Consultor Legislativo (Senado Federal)',
        salario: 'R$ 28.000,00 a R$ 32.000,00',
        escolaridade: 'Nível Superior + especialização/mestrado',
        banca: 'CEBRASPE, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'ingles', nome: 'Inglês', icon: Globe },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'processo-legislativo', nome: 'Processo Legislativo', icon: FileText },
          { id: 'regimento-interno-senado', nome: 'Regimento Interno do Senado', icon: BookOpen },
          { id: 'conhecimentos-especificos-area', nome: 'Conhecimentos Específicos', icon: Target },
        ]
      },
      {
        id: 'analista-legislativo-camara',
        nome: 'Analista Legislativo (Câmara dos Deputados)',
        salario: 'R$ 18.000,00 a R$ 22.000,00',
        escolaridade: 'Nível Superior (conforme área)',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'processo-legislativo', nome: 'Processo Legislativo', icon: FileText },
          { id: 'administracao-publica', nome: 'Administração Pública', icon: Building },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'analista-legislativo-senado',
        nome: 'Analista Legislativo (Senado Federal)',
        salario: 'R$ 20.000,00 a R$ 24.000,00',
        escolaridade: 'Nível Superior',
        banca: 'CEBRASPE, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'processo-legislativo', nome: 'Processo Legislativo', icon: FileText },
          { id: 'administracao-publica', nome: 'Administração Pública', icon: Building },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'tecnico-legislativo-camara',
        nome: 'Técnico Legislativo (Câmara dos Deputados)',
        salario: 'R$ 10.000,00 a R$ 12.000,00',
        escolaridade: 'Nível Médio completo',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional (noções)', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo (noções)', icon: Building },
          { id: 'processo-legislativo', nome: 'Processo Legislativo (noções)', icon: FileText },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'tecnico-legislativo-senado',
        nome: 'Técnico Legislativo (Senado Federal)',
        salario: 'R$ 12.000,00 a R$ 14.000,00',
        escolaridade: 'Nível Médio completo',
        banca: 'CEBRASPE',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional (noções)', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo (noções)', icon: Building },
          { id: 'informatica', nome: 'Informática', icon: Globe },
        ]
      },
      {
        id: 'assembleia-legislativa',
        nome: 'Assembleias Legislativas Estaduais',
        salario: 'R$ 8.000,00 a R$ 18.000,00 (varia por estado)',
        escolaridade: 'Médio ou Superior (conforme cargo)',
        banca: 'FCC, VUNESP, CEBRASPE, FGV',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo', icon: Building },
          { id: 'processo-legislativo-estadual', nome: 'Processo Legislativo Estadual', icon: FileText },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'regimento-interno-assembleia', nome: 'Regimento Interno da Assembleia', icon: BookOpen },
        ]
      },
      {
        id: 'camara-municipal',
        nome: 'Câmaras Municipais',
        salario: 'R$ 3.000,00 a R$ 10.000,00 (varia por município)',
        escolaridade: 'Médio ou Superior (conforme cargo)',
        banca: 'Diversas (prefeituras locais)',
        materias: [
          { id: 'portugues', nome: 'Língua Portuguesa', icon: FileText },
          { id: 'raciocinio', nome: 'Raciocínio Lógico', icon: Brain },
          { id: 'direito-constitucional', nome: 'Direito Constitucional (noções)', icon: Scale },
          { id: 'direito-administrativo', nome: 'Direito Administrativo (noções)', icon: Building },
          { id: 'informatica', nome: 'Informática', icon: Globe },
          { id: 'lei-organica-municipal', nome: 'Lei Orgânica Municipal', icon: Scale },
          { id: 'regimento-interno-camara-municipal', nome: 'Regimento Interno da Câmara', icon: BookOpen },
        ]
      },
    ]
  },
  questoes: {
    id: 'questoes',
    nome: 'Banco de Questões',
    descricao: 'Simulados, questões e provas por banca e matéria',
    cor: '#7e22ce',
    corSecundaria: '#a855f7',
    imagem: 'https://cdn-icons-png.flaticon.com/512/2232/2232688.png',
    cargos: [
      {
        id: 'questoes-cebraspe',
        nome: 'Questões CEBRASPE (UnB/CESPE)',
        salario: 'Banco com milhares de questões',
        escolaridade: 'Todos os níveis',
        banca: 'CEBRASPE',
        materias: [
          { id: 'questoes-cebraspe-portugues', nome: 'Português CEBRASPE', icon: FileText },
          { id: 'questoes-cebraspe-direito', nome: 'Direito CEBRASPE', icon: Scale },
          { id: 'questoes-cebraspe-informatica', nome: 'Informática CEBRASPE', icon: Globe },
          { id: 'questoes-cebraspe-raciocinio', nome: 'Raciocínio Lógico CEBRASPE', icon: Brain },
          { id: 'questoes-cebraspe-conhecimentos-gerais', nome: 'Conhecimentos Gerais CEBRASPE', icon: BookOpen },
        ]
      },
      {
        id: 'questoes-fcc',
        nome: 'Questões FCC (Fundação Carlos Chagas)',
        salario: 'Banco com milhares de questões',
        escolaridade: 'Todos os níveis',
        banca: 'FCC',
        materias: [
          { id: 'questoes-fcc-portugues', nome: 'Português FCC', icon: FileText },
          { id: 'questoes-fcc-direito', nome: 'Direito FCC', icon: Scale },
          { id: 'questoes-fcc-matematica', nome: 'Matemática FCC', icon: Calculator },
          { id: 'questoes-fcc-raciocinio', nome: 'Raciocínio Lógico FCC', icon: Brain },
          { id: 'questoes-fcc-conhecimentos-gerais', nome: 'Conhecimentos Gerais FCC', icon: BookOpen },
        ]
      },
      {
        id: 'questoes-fgv',
        nome: 'Questões FGV (Fundação Getúlio Vargas)',
        salario: 'Banco com milhares de questões',
        escolaridade: 'Todos os níveis',
        banca: 'FGV',
        materias: [
          { id: 'questoes-fgv-portugues', nome: 'Português FGV', icon: FileText },
          { id: 'questoes-fgv-direito', nome: 'Direito FGV', icon: Scale },
          { id: 'questoes-fgv-raciocinio', nome: 'Raciocínio Lógico FGV', icon: Brain },
          { id: 'questoes-fgv-administracao', nome: 'Administração FGV', icon: Building },
          { id: 'questoes-fgv-conhecimentos-gerais', nome: 'Conhecimentos Gerais FGV', icon: BookOpen },
        ]
      },
      {
        id: 'questoes-vunesp',
        nome: 'Questões VUNESP',
        salario: 'Banco com milhares de questões',
        escolaridade: 'Todos os níveis',
        banca: 'VUNESP',
        materias: [
          { id: 'questoes-vunesp-portugues', nome: 'Português VUNESP', icon: FileText },
          { id: 'questoes-vunesp-matematica', nome: 'Matemática VUNESP', icon: Calculator },
          { id: 'questoes-vunesp-direito', nome: 'Direito VUNESP', icon: Scale },
          { id: 'questoes-vunesp-conhecimentos-gerais', nome: 'Conhecimentos Gerais VUNESP', icon: BookOpen },
        ]
      },
      {
        id: 'questoes-cesgranrio',
        nome: 'Questões CESGRANRIO',
        salario: 'Banco com milhares de questões',
        escolaridade: 'Todos os níveis',
        banca: 'CESGRANRIO',
        materias: [
          { id: 'questoes-cesgranrio-portugues', nome: 'Português CESGRANRIO', icon: FileText },
          { id: 'questoes-cesgranrio-matematica', nome: 'Matemática CESGRANRIO', icon: Calculator },
          { id: 'questoes-cesgranrio-direito', nome: 'Direito CESGRANRIO', icon: Scale },
          { id: 'questoes-cesgranrio-conhecimentos-gerais', nome: 'Conhecimentos Gerais CESGRANRIO', icon: BookOpen },
        ]
      },
      {
        id: 'simulados-gerais',
        nome: 'Simulados Completos por Área',
        salario: 'Simulados completos de concursos',
        escolaridade: 'Todos os níveis',
        banca: 'Todas as bancas',
        materias: [
          { id: 'simulado-policial', nome: 'Simulado Carreiras Policiais', icon: Shield },
          { id: 'simulado-fiscal', nome: 'Simulado Carreiras Fiscais', icon: Calculator },
          { id: 'simulado-bancario', nome: 'Simulado Carreiras Bancárias', icon: Building },
          { id: 'simulado-juridico', nome: 'Simulado Carreiras Jurídicas', icon: Scale },
          { id: 'simulado-administrativo', nome: 'Simulado Carreiras Administrativas', icon: FileText },
        ]
      },
      {
        id: 'provas-anteriores',
        nome: 'Provas Anteriores Completas',
        salario: 'Download de provas de anos anteriores',
        escolaridade: 'Todos os níveis',
        banca: 'Todas as bancas',
        materias: [
          { id: 'provas-federais', nome: 'Provas Concursos Federais', icon: Flag },
          { id: 'provas-estaduais', nome: 'Provas Concursos Estaduais', icon: Globe },
          { id: 'provas-municipais', nome: 'Provas Concursos Municipais', icon: Building },
          { id: 'provas-tribunais', nome: 'Provas Tribunais', icon: Scale },
          { id: 'provas-policiais', nome: 'Provas Carreiras Policiais', icon: Shield },
        ]
      },
    ]
  }
};

// =====================================================
// CONTEÍšDO POR MATÍ‰RIA - LINKS 100% LIVRES
// =====================================================

const conteudoMaterias = {
  'portugues': {
    apostilas: [
      { titulo: 'Buscar Apostila de Português para Concursos', url: 'https://www.google.com/search?q=apostila+portugu%C3%AAs+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
      { titulo: 'Apostila Gramática e Interpretação', url: 'https://www.google.com/search?q=apostila+gram%C3%A1tica+interpreta%C3%A7%C3%A3o+texto+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso Completo de Português', url: 'https://www.youtube.com/results?search_query=curso+completo+portugues+concurso+publico+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Interpretação de Texto para Concursos', url: 'https://www.youtube.com/results?search_query=interpreta%C3%A7%C3%A3o+texto+concurso+aula+completa', descricao: 'Aulas gratuitas' },
      { titulo: 'Gramática para Concursos', url: 'https://www.youtube.com/results?search_query=gram%C3%A1tica+concurso+p%C3%BAblico+curso+completo', descricao: 'Curso completo grátis' },
    ],
    questoes: [
      { titulo: 'Simulados de Português - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Português - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#portugues', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores - Download', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito de provas' },
    ],
  },
  'raciocinio': {
    apostilas: [
      { titulo: 'Buscar Apostila de Raciocínio Lógico', url: 'https://www.google.com/search?q=apostila+racioc%C3%ADnio+l%C3%B3gico+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
      { titulo: 'Apostila Lógica Proposicional', url: 'https://www.google.com/search?q=apostila+l%C3%B3gica+proposicional+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Raciocínio Lógico Completo', url: 'https://www.youtube.com/results?search_query=raciocinio+logico+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Lógica Proposicional', url: 'https://www.youtube.com/results?search_query=logica+proposicional+concurso+aula', descricao: 'Aulas gratuitas' },
      { titulo: 'Equivalências e Negações', url: 'https://www.youtube.com/results?search_query=equivalencias+nega%C3%A7oes+logica+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Raciocínio Lógico - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Raciocínio Lógico - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#raciocinio-logico', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'informatica': {
    apostilas: [
      { titulo: 'Buscar Apostila de Informática', url: 'https://www.google.com/search?q=apostila+inform%C3%A1tica+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
      { titulo: 'Apostila Windows e Linux', url: 'https://www.google.com/search?q=apostila+windows+linux+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Informática Completo', url: 'https://www.youtube.com/results?search_query=informatica+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Windows e Linux para Concursos', url: 'https://www.youtube.com/results?search_query=windows+linux+concurso+aula', descricao: 'Aulas gratuitas' },
      { titulo: 'Segurança da Informação', url: 'https://www.youtube.com/results?search_query=seguran%C3%A7a+informa%C3%A7%C3%A3o+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Informática - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Informática - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#informatica', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'direito-constitucional': {
    apostilas: [
      { titulo: 'Constituição Federal 1988 - Texto Oficial', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', descricao: 'Texto integral atualizado' },
      { titulo: 'Buscar Apostila de Constitucional', url: 'https://www.google.com/search?q=apostila+direito+constitucional+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Constitucional', url: 'https://www.youtube.com/results?search_query=direito+constitucional+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Direitos Fundamentais - Art. 5Âº', url: 'https://www.youtube.com/results?search_query=artigo+5+constitui%C3%A7%C3%A3o+concurso+aula', descricao: 'Aulas gratuitas' },
      { titulo: 'Organização do Estado', url: 'https://www.youtube.com/results?search_query=organiza%C3%A7%C3%A3o+estado+constitucional+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Constitucional - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Constitucional - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#direito-constitucional', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'direito-administrativo': {
    apostilas: [
      { titulo: 'Lei 8.112/90 - Regime Jurídico Servidores', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm', descricao: 'Texto oficial atualizado' },
      { titulo: 'Lei 9.784/99 - Processo Administrativo', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm', descricao: 'Texto oficial' },
      { titulo: 'Lei 14.133/21 - Nova Lei de Licitações', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Administrativo', url: 'https://www.google.com/search?q=apostila+direito+administrativo+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Administrativo', url: 'https://www.youtube.com/results?search_query=direito+administrativo+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Atos Administrativos', url: 'https://www.youtube.com/results?search_query=atos+administrativos+concurso+aula', descricao: 'Aulas gratuitas' },
      { titulo: 'Poderes da Administração', url: 'https://www.youtube.com/results?search_query=poderes+administra%C3%A7%C3%A3o+publica+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Administrativo - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Administrativo - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#direito-administrativo', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'direito-penal': {
    apostilas: [
      { titulo: 'Código Penal - Texto Oficial', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm', descricao: 'Texto integral atualizado' },
      { titulo: 'Buscar Apostila de Direito Penal', url: 'https://www.google.com/search?q=apostila+direito+penal+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Penal Completo', url: 'https://www.youtube.com/results?search_query=direito+penal+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Teoria do Crime', url: 'https://www.youtube.com/results?search_query=teoria+crime+direito+penal+concurso', descricao: 'Aulas gratuitas' },
      { titulo: 'Crimes em Espécie', url: 'https://www.youtube.com/results?search_query=crimes+esp%C3%A9cie+direito+penal+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Direito Penal - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Direito Penal - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#direito-penal', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'direito-processual-penal': {
    apostilas: [
      { titulo: 'Código de Processo Penal - Texto Oficial', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm', descricao: 'Texto integral atualizado' },
      { titulo: 'Buscar Apostila de Processo Penal', url: 'https://www.google.com/search?q=apostila+processo+penal+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Processo Penal', url: 'https://www.youtube.com/results?search_query=processo+penal+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Inquérito Policial', url: 'https://www.youtube.com/results?search_query=inquerito+policial+concurso+aula', descricao: 'Aulas gratuitas' },
      { titulo: 'Prisões e Medidas Cautelares', url: 'https://www.youtube.com/results?search_query=prisoes+medidas+cautelares+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Processo Penal - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Processo Penal - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#processo-penal', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'legislacao-especial': {
    apostilas: [
      { titulo: 'Lei de Drogas (11.343/06)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm', descricao: 'Texto oficial' },
      { titulo: 'Estatuto do Desarmamento (10.826/03)', url: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm', descricao: 'Texto oficial' },
      { titulo: 'Lei Maria da Penha (11.340/06)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm', descricao: 'Texto oficial' },
      { titulo: 'Crimes Hediondos (8.072/90)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8072.htm', descricao: 'Texto oficial' },
      { titulo: 'Lei de Abuso de Autoridade (13.869/19)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm', descricao: 'Texto oficial' },
      { titulo: 'Lei de Tortura (9.455/97)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9455.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila Legislação Especial', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+penal+especial+concursos+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Legislação Penal Especial Completo', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+penal+especial+concurso+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Lei de Drogas para Concursos', url: 'https://www.youtube.com/results?search_query=lei+drogas+11343+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Legislação - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Legislação - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'legislacao-transito': {
    apostilas: [
      { titulo: 'Código de Trânsito Brasileiro - CTB', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503.htm', descricao: 'Texto oficial atualizado' },
      { titulo: 'Buscar Apostila Legislação de Trânsito', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+tr%C3%A2nsito+CTB+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Legislação de Trânsito', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+transito+prf+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Crimes de Trânsito', url: 'https://www.youtube.com/results?search_query=crimes+transito+ctb+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Trânsito - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Trânsito - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas PRF Anteriores', url: 'https://www.pciconcursos.com.br/provas/policia-rodoviaria-federal/', descricao: 'Download gratuito' },
    ],
  },
  'direitos-humanos': {
    apostilas: [
      { titulo: 'Declaração Universal dos Direitos Humanos', url: 'https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos', descricao: 'Texto oficial ONU' },
      { titulo: 'Pacto de San José da Costa Rica', url: 'https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila Direitos Humanos', url: 'https://www.google.com/search?q=apostila+direitos+humanos+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direitos Humanos', url: 'https://www.youtube.com/results?search_query=direitos+humanos+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Direitos Humanos para Policiais', url: 'https://www.youtube.com/results?search_query=direitos+humanos+policia+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Direitos Humanos - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Direitos Humanos - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'contabilidade': {
    apostilas: [
      { titulo: 'Buscar Apostila de Contabilidade', url: 'https://www.google.com/search?q=apostila+contabilidade+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
      { titulo: 'Apostila Contabilidade para PF', url: 'https://www.google.com/search?q=apostila+contabilidade+pol%C3%ADcia+federal+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Contabilidade Completo', url: 'https://www.youtube.com/results?search_query=contabilidade+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Contabilidade para PF', url: 'https://www.youtube.com/results?search_query=contabilidade+policia+federal+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Contabilidade - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Contabilidade - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#contabilidade', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'estatistica': {
    apostilas: [
      { titulo: 'Buscar Apostila de Estatística', url: 'https://www.google.com/search?q=apostila+estat%C3%ADstica+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Estatística Completo', url: 'https://www.youtube.com/results?search_query=estatistica+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Estatística para PF', url: 'https://www.youtube.com/results?search_query=estatistica+policia+federal+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Estatística - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Estatística - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'matematica': {
    apostilas: [
      { titulo: 'Buscar Apostila de Matemática', url: 'https://www.google.com/search?q=apostila+matem%C3%A1tica+concursos+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
      { titulo: 'Apostila Matemática Básica', url: 'https://www.google.com/search?q=apostila+matem%C3%A1tica+b%C3%A1sica+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Matemática Completo', url: 'https://www.youtube.com/results?search_query=matematica+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Matemática Básica', url: 'https://www.youtube.com/results?search_query=matematica+basica+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Matemática - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Matemática - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#matematica', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'fisica': {
    apostilas: [
      { titulo: 'Buscar Apostila de Física para PRF', url: 'https://www.google.com/search?q=apostila+f%C3%ADsica+PRF+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Física para PRF', url: 'https://www.youtube.com/results?search_query=fisica+prf+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Física Aplicada ao Trânsito', url: 'https://www.youtube.com/results?search_query=fisica+transito+prf+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Física - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Física - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#fisica', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas PRF Anteriores', url: 'https://www.pciconcursos.com.br/provas/policia-rodoviaria-federal/', descricao: 'Download gratuito' },
    ],
  },
  'execucao-penal': {
    apostilas: [
      { titulo: 'Lei de Execução Penal (7.210/84)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l7210.htm', descricao: 'Texto oficial atualizado' },
      { titulo: 'Buscar Apostila de Execução Penal', url: 'https://www.google.com/search?q=apostila+execu%C3%A7%C3%A3o+penal+LEP+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Execução Penal', url: 'https://www.youtube.com/results?search_query=execu%C3%A7%C3%A3o+penal+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'LEP para Polícia Penal', url: 'https://www.youtube.com/results?search_query=lep+policia+penal+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Execução Penal - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Execução Penal - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'medicina-legal': {
    apostilas: [
      { titulo: 'Buscar Apostila de Medicina Legal', url: 'https://www.google.com/search?q=apostila+medicina+legal+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Medicina Legal', url: 'https://www.youtube.com/results?search_query=medicina+legal+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Medicina Legal para Polícia Civil', url: 'https://www.youtube.com/results?search_query=medicina+legal+policia+civil+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Medicina Legal - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Medicina Legal - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'historia': {
    apostilas: [
      { titulo: 'Buscar Apostila de História do Brasil', url: 'https://www.google.com/search?q=apostila+hist%C3%B3ria+brasil+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de História do Brasil', url: 'https://www.youtube.com/results?search_query=historia+brasil+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados de História - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de História - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#historia', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'geografia': {
    apostilas: [
      { titulo: 'Buscar Apostila de Geografia', url: 'https://www.google.com/search?q=apostila+geografia+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Geografia', url: 'https://www.youtube.com/results?search_query=geografia+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados de Geografia - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Geografia - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#geografia', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'fisica-militar': {
    apostilas: [
      { titulo: 'Buscar Apostila de Física para Militares', url: 'https://www.google.com/search?q=apostila+f%C3%ADsica+concurso+militar+ESA+EsPCEx+EEAR+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Física para Militares', url: 'https://www.youtube.com/results?search_query=f%C3%ADsica+concurso+militar+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Física para EEAR', url: 'https://www.youtube.com/results?search_query=f%C3%ADsica+EEAR+aula+completa', descricao: 'Aulas gratuitas' },
      { titulo: 'Física para EsPCEx', url: 'https://www.youtube.com/results?search_query=f%C3%ADsica+EsPCEx+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Física - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Física - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#fisica', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Militares', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'quimica': {
    apostilas: [
      { titulo: 'Buscar Apostila de Química', url: 'https://www.google.com/search?q=apostila+qu%C3%ADmica+concurso+militar+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Química Completo', url: 'https://www.youtube.com/results?search_query=qu%C3%ADmica+concurso+militar+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Química para EsPCEx', url: 'https://www.youtube.com/results?search_query=qu%C3%ADmica+EsPCEx+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Química - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Química - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#quimica', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'ingles': {
    apostilas: [
      { titulo: 'Buscar Apostila de Inglês para Concursos', url: 'https://www.google.com/search?q=apostila+ingl%C3%AAs+concurso+militar+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Inglês para Concursos', url: 'https://www.youtube.com/results?search_query=ingl%C3%AAs+concurso+militar+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Inglês para EEAR', url: 'https://www.youtube.com/results?search_query=ingl%C3%AAs+EEAR+aula+completa', descricao: 'Aulas gratuitas' },
      { titulo: 'Inglês para ESA', url: 'https://www.youtube.com/results?search_query=ingl%C3%AAs+ESA+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Inglês - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Inglês - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#ingles', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'redacao': {
    apostilas: [
      { titulo: 'Buscar Apostila de Redação', url: 'https://www.google.com/search?q=apostila+reda%C3%A7%C3%A3o+concurso+militar+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Redação para Concursos', url: 'https://www.youtube.com/results?search_query=reda%C3%A7%C3%A3o+concurso+militar+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Redação para ESA e EsPCEx', url: 'https://www.youtube.com/results?search_query=reda%C3%A7%C3%A3o+ESA+EsPCEx+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Temas de Redação - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Temas de Redação - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores com Redação', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'ciencias': {
    apostilas: [
      { titulo: 'Buscar Apostila de Ciências (Física/Química)', url: 'https://www.google.com/search?q=apostila+ci%C3%AAncias+f%C3%ADsica+qu%C3%ADmica+concurso+marinha+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Ciências para Marinha', url: 'https://www.youtube.com/results?search_query=ci%C3%AAncias+concurso+marinha+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados de Ciências - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Ciências - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Marinha', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'conhecimentos-especificos': {
    apostilas: [
      { titulo: 'Buscar Apostila de Conhecimentos Específicos', url: 'https://www.google.com/search?q=apostila+conhecimentos+espec%C3%ADficos+concurso+marinha+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Aulas de Conhecimentos Específicos', url: 'https://www.youtube.com/results?search_query=conhecimentos+espec%C3%ADficos+concurso+marinha+aula', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  // MATÍ‰RIAS ÍREA FISCAL
  'direito-tributario': {
    apostilas: [
      { titulo: 'Código Tributário Nacional - CTN', url: 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm', descricao: 'Texto oficial atualizado' },
      { titulo: 'Buscar Apostila de Direito Tributário', url: 'https://www.google.com/search?q=apostila+direito+tribut%C3%A1rio+concurso+fiscal+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Tributário Completo', url: 'https://www.youtube.com/results?search_query=direito+tribut%C3%A1rio+concurso+fiscal+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'CTN para Concursos', url: 'https://www.youtube.com/results?search_query=CTN+c%C3%B3digo+tribut%C3%A1rio+nacional+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Tributário - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Tributário - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#direito-tributario', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Írea Fiscal', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'contabilidade-geral': {
    apostilas: [
      { titulo: 'Buscar Apostila de Contabilidade Geral', url: 'https://www.google.com/search?q=apostila+contabilidade+geral+concurso+fiscal+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Contabilidade Geral', url: 'https://www.youtube.com/results?search_query=contabilidade+geral+concurso+fiscal+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Contabilidade para Receita Federal', url: 'https://www.youtube.com/results?search_query=contabilidade+receita+federal+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Contabilidade - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Contabilidade - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#contabilidade', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Írea Fiscal', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'auditoria': {
    apostilas: [
      { titulo: 'Buscar Apostila de Auditoria', url: 'https://www.google.com/search?q=apostila+auditoria+concurso+fiscal+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Auditoria para Concursos', url: 'https://www.youtube.com/results?search_query=auditoria+concurso+fiscal+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados de Auditoria - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Auditoria - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Írea Fiscal', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'legislacao-aduaneira': {
    apostilas: [
      { titulo: 'Regulamento Aduaneiro - Decreto 6.759', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d6759.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Legislação Aduaneira', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+aduaneira+receita+federal+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Legislação Aduaneira', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+aduaneira+receita+federal+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados de Aduaneira - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Aduaneira - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Receita Federal', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'comercio-internacional': {
    apostilas: [
      { titulo: 'Buscar Apostila de Comércio Internacional', url: 'https://www.google.com/search?q=apostila+com%C3%A9rcio+internacional+concurso+receita+federal+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Comércio Internacional', url: 'https://www.youtube.com/results?search_query=com%C3%A9rcio+internacional+concurso+receita+federal+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Receita Federal', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'economia': {
    apostilas: [
      { titulo: 'Buscar Apostila de Economia', url: 'https://www.google.com/search?q=apostila+economia+concurso+fiscal+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Economia para Concursos', url: 'https://www.youtube.com/results?search_query=economia+concurso+fiscal+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Microeconomia e Macroeconomia', url: 'https://www.youtube.com/results?search_query=microeconomia+macroeconomia+concurso+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Economia - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Economia - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Írea Fiscal', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'matematica-financeira': {
    apostilas: [
      { titulo: 'Buscar Apostila de Matemática Financeira', url: 'https://www.google.com/search?q=apostila+matem%C3%A1tica+financeira+concurso+fiscal+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Matemática Financeira', url: 'https://www.youtube.com/results?search_query=matem%C3%A1tica+financeira+concurso+fiscal+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados de Mat. Financeira - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Mat. Financeira - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Írea Fiscal', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'direito-civil': {
    apostilas: [
      { titulo: 'Código Civil - Lei 10.406/02', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm', descricao: 'Texto oficial atualizado' },
      { titulo: 'Buscar Apostila de Direito Civil', url: 'https://www.google.com/search?q=apostila+direito+civil+concurso+fiscal+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Civil', url: 'https://www.youtube.com/results?search_query=direito+civil+concurso+fiscal+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados de Direito Civil - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Direito Civil - Site 2', url: 'https://www.pciconcursos.com.br/simulados/#direito-civil', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'legislacao-tributaria-estadual': {
    apostilas: [
      { titulo: 'Buscar Apostila de ICMS/Legislação Estadual', url: 'https://www.google.com/search?q=apostila+ICMS+legisla%C3%A7%C3%A3o+tribut%C3%A1ria+estadual+SEFAZ+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Legislação Tributária Estadual', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+tribut%C3%A1ria+estadual+ICMS+SEFAZ+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores SEFAZ', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'legislacao-municipal': {
    apostilas: [
      { titulo: 'Buscar Apostila de Legislação Municipal/ISS', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+municipal+ISS+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Legislação Municipal', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+municipal+ISS+concurso+auditor+fiscal+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores ISS', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  // MATÍ‰RIAS CARREIRAS BANCÍRIAS
  'conhecimentos-bancarios': {
    apostilas: [
      { titulo: 'Buscar Apostila de Conhecimentos Bancários', url: 'https://www.google.com/search?q=apostila+conhecimentos+banc%C3%A1rios+concurso+BB+Caixa+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Conhecimentos Bancários', url: 'https://www.youtube.com/results?search_query=conhecimentos+banc%C3%A1rios+concurso+BB+Caixa+curso+completo+playlist', descricao: 'Playlists no YouTube' },
      { titulo: 'Produtos Bancários', url: 'https://www.youtube.com/results?search_query=produtos+banc%C3%A1rios+concurso+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados Bancários - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados Bancários - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BB e Caixa', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'atualidades': {
    apostilas: [
      { titulo: 'Buscar Apostila de Atualidades', url: 'https://www.google.com/search?q=apostila+atualidades+concurso+2024+2025+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Atualidades para Concursos', url: 'https://www.youtube.com/results?search_query=atualidades+concurso+2024+2025+aula+completa', descricao: 'Playlists no YouTube' },
      { titulo: 'Atualidades do Mercado Financeiro', url: 'https://www.youtube.com/results?search_query=atualidades+mercado+financeiro+concurso+banc%C3%A1rio', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados de Atualidades - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados de Atualidades - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'conhecimentos-especificos-bndes': {
    apostilas: [
      { titulo: 'Buscar Apostila de Conhecimentos Específicos BNDES', url: 'https://www.google.com/search?q=apostila+conhecimentos+espec%C3%ADficos+BNDES+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Aulas para BNDES', url: 'https://www.youtube.com/results?search_query=BNDES+concurso+aula+completa+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BNDES', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'economia-bacen': {
    apostilas: [
      { titulo: 'Buscar Apostila de Economia para Banco Central', url: 'https://www.google.com/search?q=apostila+economia+finan%C3%A7as+Banco+Central+BACEN+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Economia para Banco Central', url: 'https://www.youtube.com/results?search_query=economia+Banco+Central+BACEN+concurso+curso+completo', descricao: 'Playlists no YouTube' },
      { titulo: 'Finanças Públicas', url: 'https://www.youtube.com/results?search_query=finan%C3%A7as+p%C3%BAblicas+concurso+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BACEN', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'ti-bacen': {
    apostilas: [
      { titulo: 'Buscar Apostila de TI para Banco Central', url: 'https://www.google.com/search?q=apostila+tecnologia+informa%C3%A7%C3%A3o+TI+Banco+Central+BACEN+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'TI para Banco Central', url: 'https://www.youtube.com/results?search_query=tecnologia+informa%C3%A7%C3%A3o+TI+Banco+Central+BACEN+concurso+curso', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BACEN', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  // MATÍ‰RIAS CARREIRAS JURÍDICAS
  'direito-civil': {
    apostilas: [
      { titulo: 'Buscar Apostila de Direito Civil', url: 'https://www.google.com/search?q=apostila+direito+civil+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso Completo de Direito Civil', url: 'https://www.youtube.com/results?search_query=direito+civil+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados Direito Civil - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados Direito Civil - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
    legislacao: [
      { titulo: 'Código Civil - Lei 10.406/02', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm', descricao: 'Texto oficial atualizado' },
    ],
  },
  'direito-processual-civil': {
    apostilas: [
      { titulo: 'Buscar Apostila de Processo Civil', url: 'https://www.google.com/search?q=apostila+direito+processual+civil+CPC+concurso+pdf+download', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Processo Civil', url: 'https://www.youtube.com/results?search_query=direito+processual+civil+CPC+concurso+curso+completo', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados Processo Civil - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados Processo Civil - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
    legislacao: [
      { titulo: 'CPC - Código de Processo Civil', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm', descricao: 'Lei 13.105/15' },
    ],
  },
  'direito-penal': {
    apostilas: [
      { titulo: 'Buscar Apostila de Direito Penal', url: 'https://www.google.com/search?q=apostila+direito+penal+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso Completo de Direito Penal', url: 'https://www.youtube.com/results?search_query=direito+penal+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados Direito Penal - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados Direito Penal - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
    legislacao: [
      { titulo: 'Código Penal - Decreto-Lei 2.848/40', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm', descricao: 'Texto oficial atualizado' },
    ],
  },
  'direito-processual-penal': {
    apostilas: [
      { titulo: 'Buscar Apostila de Processo Penal', url: 'https://www.google.com/search?q=apostila+direito+processual+penal+CPP+concurso+pdf+download', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Processo Penal', url: 'https://www.youtube.com/results?search_query=direito+processual+penal+CPP+concurso+curso+completo', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados Processo Penal - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados Processo Penal - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
    legislacao: [
      { titulo: 'CPP - Código de Processo Penal', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm', descricao: 'Decreto-Lei 3.689/41' },
    ],
  },
  'direito-empresarial': {
    apostilas: [
      { titulo: 'Buscar Apostila de Direito Empresarial', url: 'https://www.google.com/search?q=apostila+direito+empresarial+comercial+concurso+pdf+download', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Empresarial', url: 'https://www.youtube.com/results?search_query=direito+empresarial+comercial+concurso+curso+completo', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'direitos-humanos': {
    apostilas: [
      { titulo: 'Buscar Apostila de Direitos Humanos', url: 'https://www.google.com/search?q=apostila+direitos+humanos+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direitos Humanos', url: 'https://www.youtube.com/results?search_query=direitos+humanos+concurso+curso+completo+playlist', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'eca': {
    apostilas: [
      { titulo: 'Buscar Apostila de ECA', url: 'https://www.google.com/search?q=apostila+ECA+estatuto+crian%C3%A7a+adolescente+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de ECA', url: 'https://www.youtube.com/results?search_query=ECA+estatuto+crian%C3%A7a+adolescente+concurso+curso+completo', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
    legislacao: [
      { titulo: 'ECA - Lei 8.069/90', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm', descricao: 'Estatuto da Criança e do Adolescente' },
    ],
  },
  'direito-eleitoral': {
    apostilas: [
      { titulo: 'Buscar Apostila de Direito Eleitoral', url: 'https://www.google.com/search?q=apostila+direito+eleitoral+concurso+pdf+download+gratuito', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Eleitoral', url: 'https://www.youtube.com/results?search_query=direito+eleitoral+concurso+curso+completo', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'legislacao-mp': {
    apostilas: [
      { titulo: 'Buscar Apostila de Legislação do MP', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+minist%C3%A9rio+p%C3%BAblico+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Legislação Institucional do MP', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+institucional+minist%C3%A9rio+p%C3%BAblico+concurso', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores MP', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'legislacao-defensoria': {
    apostilas: [
      { titulo: 'Buscar Apostila de Legislação da Defensoria', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+defensoria+p%C3%BAblica+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Legislação da Defensoria Pública', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+defensoria+p%C3%BAblica+concurso+curso', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Defensoria', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
    legislacao: [
      { titulo: 'LC 80/94 - Lei Orgânica da Defensoria', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp80.htm', descricao: 'Lei Complementar 80/1994' },
    ],
  },
  'legislacao-mpu': {
    apostilas: [
      { titulo: 'Buscar Apostila de Legislação do MPU', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+MPU+minist%C3%A9rio+p%C3%BAblico+uni%C3%A3o+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Legislação do MPU', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+MPU+minist%C3%A9rio+p%C3%BAblico+uni%C3%A3o+concurso', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores MPU', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  // MATÉRIAS ÁREA ADMINISTRATIVA
  'legislacao-previdenciaria': {
    apostilas: [
      { titulo: 'Lei 8.213/91 - Planos de Benefícios da Previdência', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm', descricao: 'Texto oficial atualizado' },
      { titulo: 'Lei 8.212/91 - Organização da Seguridade Social', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm', descricao: 'Texto oficial' },
      { titulo: 'Decreto 3.048/99 - Regulamento da Previdência', url: 'https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Legislação Previdenciária', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+previdenci%C3%A1ria+INSS+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Legislação Previdenciária', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+previdenci%C3%A1ria+INSS+concurso+curso+completo', descricao: 'Playlists no YouTube' },
      { titulo: 'Lei 8.213 para INSS', url: 'https://www.youtube.com/results?search_query=lei+8213+INSS+concurso+aula+completa', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores INSS', url: 'https://www.pciconcursos.com.br/provas/inss/', descricao: 'Download gratuito' },
    ],
  },
  'direito-previdenciario': {
    apostilas: [
      { titulo: 'Lei 8.213/91 - Planos de Benefícios', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Direito Previdenciário', url: 'https://www.google.com/search?q=apostila+direito+previdenci%C3%A1rio+concurso+INSS+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Previdenciário', url: 'https://www.youtube.com/results?search_query=direito+previdenci%C3%A1rio+concurso+INSS+curso+completo', descricao: 'Playlists no YouTube' },
      { titulo: 'Benefícios Previdenciários', url: 'https://www.youtube.com/results?search_query=benef%C3%ADcios+previdenci%C3%A1rios+INSS+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores INSS', url: 'https://www.pciconcursos.com.br/provas/inss/', descricao: 'Download gratuito' },
    ],
  },
  'servico-social': {
    apostilas: [
      { titulo: 'Buscar Apostila de Serviço Social', url: 'https://www.google.com/search?q=apostila+servi%C3%A7o+social+concurso+INSS+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Serviço Social para Concursos', url: 'https://www.youtube.com/results?search_query=servi%C3%A7o+social+concurso+INSS+curso+completo', descricao: 'Playlists no YouTube' },
      { titulo: 'Serviço Social na Previdência', url: 'https://www.youtube.com/results?search_query=servi%C3%A7o+social+previd%C3%AAncia+INSS+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores INSS', url: 'https://www.pciconcursos.com.br/provas/inss/', descricao: 'Download gratuito' },
    ],
  },
  'etica-servico-publico': {
    apostilas: [
      { titulo: 'Decreto 1.171/94 - Código de Ética do Servidor', url: 'https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Ética no Serviço Público', url: 'https://www.google.com/search?q=apostila+%C3%A9tica+servi%C3%A7o+p%C3%BAblico+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Ética no Serviço Público', url: 'https://www.youtube.com/results?search_query=%C3%A9tica+servi%C3%A7o+p%C3%BAblico+concurso+curso+completo', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'conhecimentos-gerais': {
    apostilas: [
      { titulo: 'Buscar Apostila de Conhecimentos Gerais', url: 'https://www.google.com/search?q=apostila+conhecimentos+gerais+atualidades+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Atualidades e Conhecimentos Gerais', url: 'https://www.youtube.com/results?search_query=conhecimentos+gerais+atualidades+concurso+aula', descricao: 'Playlists no YouTube' },
      { titulo: 'Resumo Semanal de Atualidades', url: 'https://www.youtube.com/results?search_query=resumo+semanal+atualidades+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'conhecimentos-correios': {
    apostilas: [
      { titulo: 'Buscar Apostila sobre Correios', url: 'https://www.google.com/search?q=apostila+conhecimentos+correios+hist%C3%B3ria+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Conhecimentos sobre Correios', url: 'https://www.youtube.com/results?search_query=conhecimentos+correios+concurso+aula', descricao: 'Playlists no YouTube' },
      { titulo: 'História dos Correios', url: 'https://www.youtube.com/results?search_query=hist%C3%B3ria+correios+brasil+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Correios', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download gratuito' },
    ],
  },
  'conhecimentos-especificos-correios': {
    apostilas: [
      { titulo: 'Buscar Apostila de Conhecimentos Específicos', url: 'https://www.google.com/search?q=apostila+conhecimentos+espec%C3%ADficos+correios+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Aulas de Conhecimentos Específicos', url: 'https://www.youtube.com/results?search_query=conhecimentos+espec%C3%ADficos+correios+concurso+aula', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Correios', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download gratuito' },
    ],
  },
  'controle-externo': {
    apostilas: [
      { titulo: 'Lei 8.443/92 - Lei Orgânica do TCU', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8443.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Controle Externo', url: 'https://www.google.com/search?q=apostila+controle+externo+TCU+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Controle Externo', url: 'https://www.youtube.com/results?search_query=controle+externo+TCU+concurso+curso+completo', descricao: 'Playlists no YouTube' },
      { titulo: 'TCU e Controle Externo', url: 'https://www.youtube.com/results?search_query=TCU+tribunal+contas+controle+externo+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TCU', url: 'https://www.pciconcursos.com.br/provas/tcu/', descricao: 'Download gratuito' },
    ],
  },
  'controle-interno': {
    apostilas: [
      { titulo: 'Buscar Apostila de Controle Interno', url: 'https://www.google.com/search?q=apostila+controle+interno+CGU+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Controle Interno', url: 'https://www.youtube.com/results?search_query=controle+interno+CGU+concurso+curso+completo', descricao: 'Playlists no YouTube' },
      { titulo: 'CGU e Controle Interno', url: 'https://www.youtube.com/results?search_query=CGU+controladoria+controle+interno+aula', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores CGU', url: 'https://www.pciconcursos.com.br/provas/cgu/', descricao: 'Download gratuito' },
    ],
  },
  'contabilidade-publica': {
    apostilas: [
      { titulo: 'Lei 4.320/64 - Normas Gerais de Direito Financeiro', url: 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Contabilidade Pública', url: 'https://www.google.com/search?q=apostila+contabilidade+p%C3%BAblica+concurso+TCU+CGU+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Contabilidade Pública', url: 'https://www.youtube.com/results?search_query=contabilidade+p%C3%BAblica+concurso+TCU+curso+completo', descricao: 'Playlists no YouTube' },
      { titulo: 'MCASP - Manual de Contabilidade Aplicada', url: 'https://www.youtube.com/results?search_query=MCASP+contabilidade+p%C3%BAblica+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TCU/CGU', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'auditoria-governamental': {
    apostilas: [
      { titulo: 'Buscar Apostila de Auditoria Governamental', url: 'https://www.google.com/search?q=apostila+auditoria+governamental+TCU+CGU+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Auditoria Governamental', url: 'https://www.youtube.com/results?search_query=auditoria+governamental+TCU+CGU+concurso+curso', descricao: 'Playlists no YouTube' },
      { titulo: 'Normas de Auditoria Governamental', url: 'https://www.youtube.com/results?search_query=normas+auditoria+governamental+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TCU/CGU', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'direito-financeiro': {
    apostilas: [
      { titulo: 'Lei 4.320/64 - Direito Financeiro', url: 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm', descricao: 'Texto oficial' },
      { titulo: 'Lei de Responsabilidade Fiscal - LC 101/2000', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila de Direito Financeiro', url: 'https://www.google.com/search?q=apostila+direito+financeiro+or%C3%A7ament%C3%A1rio+concurso+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Direito Financeiro', url: 'https://www.youtube.com/results?search_query=direito+financeiro+or%C3%A7ament%C3%A1rio+concurso+curso', descricao: 'Playlists no YouTube' },
      { titulo: 'Lei de Responsabilidade Fiscal', url: 'https://www.youtube.com/results?search_query=LRF+lei+responsabilidade+fiscal+concurso', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados - Site 1', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões gratuitas sem cadastro' },
      { titulo: 'Simulados - Site 2', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Simulados por matéria' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  // MATÉRIAS ÁREA EDUCAÇÃO
  'conhecimentos-pedagogicos': {
    apostilas: [
      { titulo: 'Buscar Apostila de Conhecimentos Pedagógicos', url: 'https://www.google.com/search?q=apostila+conhecimentos+pedag%C3%B3gicos+concurso+professor+pdf', descricao: 'Clique para buscar no Google' },
    ],
    videoaulas: [
      { titulo: 'Curso de Conhecimentos Pedagógicos', url: 'https://www.youtube.com/results?search_query=conhecimentos+pedag%C3%B3gicos+concurso+professor+curso+completo', descricao: 'Playlists no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões gratuitas' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Professor', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download gratuito' },
    ],
  },
  'didatica': {
    apostilas: [
      { titulo: 'Buscar Apostila de Didática', url: 'https://www.google.com/search?q=apostila+did%C3%A1tica+concurso+professor+pdf', descricao: 'Clique para buscar' },
    ],
    videoaulas: [
      { titulo: 'Curso de Didática', url: 'https://www.youtube.com/results?search_query=did%C3%A1tica+concurso+professor+curso', descricao: 'Aulas no YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões gratuitas' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  'legislacao-educacional': {
    apostilas: [
      { titulo: 'LDB - Lei 9.394/96', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9394.htm', descricao: 'Texto oficial' },
      { titulo: 'BNCC', url: 'http://basenacionalcomum.mec.gov.br/', descricao: 'Site oficial' },
      { titulo: 'ECA', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm', descricao: 'Lei 8.069/90' },
    ],
    videoaulas: [
      { titulo: 'LDB Completo', url: 'https://www.youtube.com/results?search_query=LDB+concurso+professor+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  'psicologia-educacao': {
    apostilas: [
      { titulo: 'Buscar Apostila Psicologia da Educação', url: 'https://www.google.com/search?q=apostila+psicologia+educa%C3%A7%C3%A3o+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Piaget, Vygotsky, Wallon', url: 'https://www.youtube.com/results?search_query=piaget+vygotsky+wallon+concurso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  'metodologias-ensino': {
    apostilas: [
      { titulo: 'Buscar Apostila Metodologias', url: 'https://www.google.com/search?q=apostila+metodologias+ensino+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Metodologias Ativas', url: 'https://www.youtube.com/results?search_query=metodologias+ativas+ensino', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  'avaliacao-educacional': {
    apostilas: [
      { titulo: 'Buscar Apostila Avaliação', url: 'https://www.google.com/search?q=apostila+avalia%C3%A7%C3%A3o+educacional+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Avaliação da Aprendizagem', url: 'https://www.youtube.com/results?search_query=avalia%C3%A7%C3%A3o+aprendizagem', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  'tecnologias-educacao': {
    apostilas: [
      { titulo: 'Buscar Apostila Tecnologias', url: 'https://www.google.com/search?q=apostila+tecnologias+educa%C3%A7%C3%A3o+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'TDIC na Educação', url: 'https://www.youtube.com/results?search_query=tecnologias+digitais+educa%C3%A7%C3%A3o', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  'conhecimentos-especificos-disciplina': {
    apostilas: [
      { titulo: 'Buscar por Disciplina Específica', url: 'https://www.google.com/search?q=apostila+conhecimentos+espec%C3%ADficos+concurso+professor', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Aulas da Disciplina', url: 'https://www.youtube.com/results?search_query=conhecimentos+espec%C3%ADficos+professor', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  'gestao-escolar': {
    apostilas: [
      { titulo: 'Buscar Apostila Gestão Escolar', url: 'https://www.google.com/search?q=apostila+gest%C3%A3o+escolar+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Gestão Democrática', url: 'https://www.youtube.com/results?search_query=gest%C3%A3o+escolar+democr%C3%A1tica', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/pedagogo/', descricao: 'Download' },
    ],
  },
  'curriculo-escolar': {
    apostilas: [
      { titulo: 'Buscar Apostila Currículo', url: 'https://www.google.com/search?q=apostila+curr%C3%ADculo+escolar+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'PPP - Projeto Político Pedagógico', url: 'https://www.youtube.com/results?search_query=PPP+projeto+pol%C3%ADtico+pedag%C3%B3gico', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/pedagogo/', descricao: 'Download' },
    ],
  },
  'educacao-inclusiva': {
    apostilas: [
      { titulo: 'Lei 13.146/2015 - LBI', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila Educação Inclusiva', url: 'https://www.google.com/search?q=apostila+educa%C3%A7%C3%A3o+inclusiva+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Educação Especial e Inclusiva', url: 'https://www.youtube.com/results?search_query=educa%C3%A7%C3%A3o+inclusiva+especial', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download' },
    ],
  },
  // MATÉRIAS ÁREA SAÚDE
  'sus-saude-publica': {
    apostilas: [
      { titulo: 'Lei 8.080/90 - SUS', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8080.htm', descricao: 'Texto oficial' },
      { titulo: 'Lei 8.142/90', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8142.htm', descricao: 'Texto oficial' },
    ],
    videoaulas: [
      { titulo: 'Curso SUS', url: 'https://www.youtube.com/results?search_query=SUS+concurso+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/saude/', descricao: 'Download' },
    ],
  },
  'enfermagem-clinica': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+enfermagem+cl%C3%ADnica+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Enfermagem Clínica', url: 'https://www.youtube.com/results?search_query=enfermagem+cl%C3%ADnica', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/enfermeiro/', descricao: 'Download' },
    ],
  },
  'fundamentos-enfermagem': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+fundamentos+enfermagem+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Fundamentos', url: 'https://www.youtube.com/results?search_query=fundamentos+enfermagem', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'saude-familia': {
    apostilas: [
      { titulo: 'PNAB 2017', url: 'https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prt2436_22_09_2017.html', descricao: 'Portaria oficial' },
    ],
    videoaulas: [
      { titulo: 'ESF', url: 'https://www.youtube.com/results?search_query=estrat%C3%A9gia+sa%C3%BAde+fam%C3%ADlia', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/acs/', descricao: 'Download' },
    ],
  },
  'anatomia-fisiologia': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+anatomia+fisiologia+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Anatomia', url: 'https://www.youtube.com/results?search_query=anatomia+fisiologia', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'farmacologia': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+farmacologia+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Farmacologia', url: 'https://www.youtube.com/results?search_query=farmacologia+concurso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'vigilancia-saude': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+vigil%C3%A2ncia+sa%C3%BAde+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Vigilância', url: 'https://www.youtube.com/results?search_query=vigil%C3%A2ncia+sa%C3%BAde', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'saude-mental': {
    apostilas: [
      { titulo: 'Lei 10.216/2001', url: 'https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10216.htm', descricao: 'Reforma Psiquiátrica' },
    ],
    videoaulas: [
      { titulo: 'Saúde Mental', url: 'https://www.youtube.com/results?search_query=sa%C3%BAde+mental+concurso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/psicologo/', descricao: 'Download' },
    ],
  },
  // MATÉRIAS ÁREA TECNOLOGIA
  'algoritmos-estruturas-dados': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+algoritmos+estruturas+dados+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Algoritmos e Estruturas', url: 'https://www.youtube.com/results?search_query=algoritmos+estruturas+dados+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas TI', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'banco-dados': {
    apostilas: [
      { titulo: 'Buscar Apostila Banco de Dados', url: 'https://www.google.com/search?q=apostila+banco+dados+SQL+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Banco de Dados e SQL', url: 'https://www.youtube.com/results?search_query=banco+dados+SQL+curso+completo', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'redes-computadores': {
    apostilas: [
      { titulo: 'Buscar Apostila Redes', url: 'https://www.google.com/search?q=apostila+redes+computadores+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Redes de Computadores', url: 'https://www.youtube.com/results?search_query=redes+computadores+curso+completo', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'seguranca-informacao': {
    apostilas: [
      { titulo: 'Buscar Apostila Segurança', url: 'https://www.google.com/search?q=apostila+seguran%C3%A7a+informa%C3%A7%C3%A3o+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Segurança da Informação', url: 'https://www.youtube.com/results?search_query=seguran%C3%A7a+informa%C3%A7%C3%A3o+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'sistemas-operacionais': {
    apostilas: [
      { titulo: 'Buscar Apostila SO', url: 'https://www.google.com/search?q=apostila+sistemas+operacionais+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Sistemas Operacionais', url: 'https://www.youtube.com/results?search_query=sistemas+operacionais+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'engenharia-software': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+engenharia+software+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Engenharia de Software', url: 'https://www.youtube.com/results?search_query=engenharia+software+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'programacao-web': {
    apostilas: [
      { titulo: 'Buscar Apostila Dev Web', url: 'https://www.google.com/search?q=apostila+desenvolvimento+web+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Desenvolvimento Web', url: 'https://www.youtube.com/results?search_query=desenvolvimento+web+curso+completo', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'lgpd': {
    apostilas: [
      { titulo: 'Lei 13.709/2018 - LGPD', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila LGPD', url: 'https://www.google.com/search?q=apostila+LGPD+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'LGPD para Concursos', url: 'https://www.youtube.com/results?search_query=LGPD+concurso+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'governanca-ti': {
    apostilas: [
      { titulo: 'Buscar Apostila Governança TI', url: 'https://www.google.com/search?q=apostila+governan%C3%A7a+TI+COBIT+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Governança de TI - COBIT', url: 'https://www.youtube.com/results?search_query=governan%C3%A7a+TI+COBIT+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  'itil': {
    apostilas: [
      { titulo: 'Buscar Apostila ITIL', url: 'https://www.google.com/search?q=apostila+ITIL+gerenciamento+servi%C3%A7os+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'ITIL v4', url: 'https://www.youtube.com/results?search_query=ITIL+v4+curso+completo', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download' },
    ],
  },
  // MATÉRIAS ÁREA SEGURANÇA PÚBLICA
  'combate-incendio': {
    apostilas: [
      { titulo: 'Buscar Apostila Combate a Incêndio', url: 'https://www.google.com/search?q=apostila+combate+inc%C3%AAndio+bombeiros+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Combate a Incêndio', url: 'https://www.youtube.com/results?search_query=combate+inc%C3%AAndio+bombeiros+curso', descricao: 'YouTube' },
      { titulo: 'Técnicas de Combate', url: 'https://www.youtube.com/results?search_query=t%C3%A9cnicas+combate+inc%C3%AAndio', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados Bombeiros', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas Bombeiros', url: 'https://www.pciconcursos.com.br/provas/bombeiro/', descricao: 'Download' },
    ],
  },
  'salvamento-resgate': {
    apostilas: [
      { titulo: 'Buscar Apostila Salvamento', url: 'https://www.google.com/search?q=apostila+salvamento+resgate+bombeiros+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Salvamento e Resgate', url: 'https://www.youtube.com/results?search_query=salvamento+resgate+bombeiros', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/bombeiro/', descricao: 'Download' },
    ],
  },
  'primeiros-socorros': {
    apostilas: [
      { titulo: 'Buscar Apostila Primeiros Socorros', url: 'https://www.google.com/search?q=apostila+primeiros+socorros+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Primeiros Socorros', url: 'https://www.youtube.com/results?search_query=primeiros+socorros+curso+completo', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'legislacao-bombeiros': {
    apostilas: [
      { titulo: 'Buscar Legislação Bombeiros por Estado', url: 'https://www.google.com/search?q=legisla%C3%A7%C3%A3o+bombeiros+militar+estado+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Legislação de Bombeiros', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+bombeiros+militar', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/bombeiro/', descricao: 'Download' },
    ],
  },
  'gestao-emergencias': {
    apostilas: [
      { titulo: 'Buscar Apostila Gestão de Emergências', url: 'https://www.google.com/search?q=apostila+gest%C3%A3o+emerg%C3%AAncias+defesa+civil+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Gestão de Emergências', url: 'https://www.youtube.com/results?search_query=gest%C3%A3o+emerg%C3%AAncias+defesa+civil', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/bombeiro/', descricao: 'Download' },
    ],
  },
  'legislacao-guarda-municipal': {
    apostilas: [
      { titulo: 'Lei 13.022/2014 - Estatuto da Guarda Municipal', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm', descricao: 'Texto oficial' },
      { titulo: 'Buscar Apostila Guarda Municipal', url: 'https://www.google.com/search?q=apostila+guarda+municipal+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Legislação Guarda Municipal', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+guarda+municipal+concurso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas Guarda Municipal', url: 'https://www.pciconcursos.com.br/provas/guarda-municipal/', descricao: 'Download' },
    ],
  },
  'defesa-pessoal': {
    apostilas: [
      { titulo: 'Buscar Apostila Defesa Pessoal', url: 'https://www.google.com/search?q=apostila+defesa+pessoal+armamento+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Defesa Pessoal e Armamento', url: 'https://www.youtube.com/results?search_query=defesa+pessoal+t%C3%A9cnicas', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/guarda-municipal/', descricao: 'Download' },
    ],
  },
  'codigo-transito-brasileiro': {
    apostilas: [
      { titulo: 'Lei 9.503/97 - Código de Trânsito Brasileiro', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503.htm', descricao: 'Texto oficial completo' },
      { titulo: 'Buscar Apostila CTB', url: 'https://www.google.com/search?q=apostila+c%C3%B3digo+tr%C3%A2nsito+brasileiro+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'CTB Completo', url: 'https://www.youtube.com/results?search_query=c%C3%B3digo+tr%C3%A2nsito+brasileiro+curso+completo', descricao: 'YouTube' },
      { titulo: 'CTB para Concursos', url: 'https://www.youtube.com/results?search_query=CTB+concurso+agente+tr%C3%A2nsito', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados CTB', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas Trânsito', url: 'https://www.pciconcursos.com.br/provas/transito/', descricao: 'Download' },
    ],
  },
  'legislacao-transito': {
    apostilas: [
      { titulo: 'Resoluções CONTRAN', url: 'https://www.gov.br/infraestrutura/pt-br/assuntos/transito/conteudo-contran/resolucoes', descricao: 'Site oficial CONTRAN' },
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+legisla%C3%A7%C3%A3o+tr%C3%A2nsito+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Legislação de Trânsito', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+tr%C3%A2nsito+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/transito/', descricao: 'Download' },
    ],
  },
  'sinalizacao-viaria': {
    apostilas: [
      { titulo: 'Manual de Sinalização Viária - CONTRAN', url: 'https://www.gov.br/infraestrutura/pt-br/assuntos/transito/conteudo-contran', descricao: 'Manual oficial' },
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+sinaliza%C3%A7%C3%A3o+vi%C3%A1ria+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Sinalização Viária', url: 'https://www.youtube.com/results?search_query=sinaliza%C3%A7%C3%A3o+vi%C3%A1ria+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/transito/', descricao: 'Download' },
    ],
  },
  'fiscalizacao-transito': {
    apostilas: [
      { titulo: 'Buscar Apostila Fiscalização', url: 'https://www.google.com/search?q=apostila+fiscaliza%C3%A7%C3%A3o+tr%C3%A2nsito+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Fiscalização de Trânsito', url: 'https://www.youtube.com/results?search_query=fiscaliza%C3%A7%C3%A3o+tr%C3%A2nsito', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/transito/', descricao: 'Download' },
    ],
  },
  'direcao-defensiva': {
    apostilas: [
      { titulo: 'Buscar Apostila Direção Defensiva', url: 'https://www.google.com/search?q=apostila+dire%C3%A7%C3%A3o+defensiva+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Direção Defensiva', url: 'https://www.youtube.com/results?search_query=dire%C3%A7%C3%A3o+defensiva+curso', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'vigilancia-patrimonial': {
    apostilas: [
      { titulo: 'Buscar Apostila Vigilância', url: 'https://www.google.com/search?q=apostila+vigil%C3%A2ncia+patrimonial+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Vigilância Patrimonial', url: 'https://www.youtube.com/results?search_query=vigil%C3%A2ncia+patrimonial', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'nocoes-seguranca': {
    apostilas: [
      { titulo: 'Buscar Apostila Noções de Segurança', url: 'https://www.google.com/search?q=apostila+no%C3%A7%C3%B5es+seguran%C3%A7a+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Noções de Segurança', url: 'https://www.youtube.com/results?search_query=no%C3%A7%C3%B5es+seguran%C3%A7a', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'nocoes-primeiros-socorros': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+no%C3%A7%C3%B5es+primeiros+socorros+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Primeiros Socorros Básico', url: 'https://www.youtube.com/results?search_query=primeiros+socorros+b%C3%A1sico', descricao: 'YouTube' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  // MATÉRIAS FUNDAMENTAIS - PARA CARGOS BÁSICOS
  'interpretacao-texto': {
    apostilas: [
      { titulo: 'Apostila Interpretação de Texto', url: 'https://www.google.com/search?q=apostila+interpreta%C3%A7%C3%A3o+texto+concurso+pdf', descricao: 'Buscar apostilas gratuitas' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST COMPLETA - Interpretação de Texto', url: 'https://www.youtube.com/results?search_query=interpreta%C3%A7%C3%A3o+texto+concurso+playlist', descricao: '✅ Videoaulas completas no YouTube' },
      { titulo: 'Curso Gratuito - Português para Concursos', url: 'https://www.youtube.com/results?search_query=portugu%C3%AAs+concurso+curso+completo+gratuito', descricao: 'Aulas organizadas em sequência' },
    ],
    questoes: [
      { titulo: 'Simulados Gratuitos', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Treinar interpretação' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'gramatica-basica': {
    apostilas: [
      { titulo: 'Apostila Gramática Básica', url: 'https://www.google.com/search?q=apostila+gram%C3%A1tica+b%C3%A1sica+concurso+pdf', descricao: 'Material gratuito' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Gramática para Concursos', url: 'https://www.youtube.com/results?search_query=gram%C3%A1tica+concurso+curso+completo', descricao: '✅ Curso completo gratuito' },
      { titulo: 'Aulas de Classes Gramaticais', url: 'https://www.youtube.com/results?search_query=classes+gramaticais+concurso', descricao: 'Substantivo, adjetivo, verbo...' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões gratuitas' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'operacoes-basicas': {
    apostilas: [
      { titulo: 'Apostila Matemática Básica', url: 'https://www.google.com/search?q=apostila+matem%C3%A1tica+b%C3%A1sica+opera%C3%A7%C3%B5es+pdf', descricao: 'Material didático' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Matemática Básica Completa', url: 'https://www.youtube.com/results?search_query=matem%C3%A1tica+b%C3%A1sica+completa+playlist', descricao: '✅ Do zero ao avançado' },
      { titulo: 'As 4 Operações Explicadas', url: 'https://www.youtube.com/results?search_query=quatro+opera%C3%A7%C3%B5es+matem%C3%A1tica+explicada', descricao: 'Soma, subtração, multiplicação, divisão' },
    ],
    questoes: [
      { titulo: 'Exercícios Online', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Praticar' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'porcentagem': {
    apostilas: [
      { titulo: 'Apostila Porcentagem', url: 'https://www.google.com/search?q=apostila+porcentagem+concurso+pdf', descricao: 'Material didático' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Porcentagem para Concursos', url: 'https://www.youtube.com/results?search_query=porcentagem+concurso+curso+completo', descricao: '✅ Aulas passo a passo' },
      { titulo: 'Porcentagem - Macetes e Dicas', url: 'https://www.youtube.com/results?search_query=porcentagem+macetes+concurso', descricao: 'Resolver mais rápido' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'regra-tres': {
    apostilas: [
      { titulo: 'Apostila Regra de Três', url: 'https://www.google.com/search?q=apostila+regra+tr%C3%AAs+concurso+pdf', descricao: 'Material completo' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Regra de Três Completa', url: 'https://www.youtube.com/results?search_query=regra+tr%C3%AAs+simples+composta+curso+completo', descricao: '✅ Simples e composta' },
      { titulo: 'Regra de Três - Resolução Comentada', url: 'https://www.youtube.com/results?search_query=regra+tr%C3%AAs+resolu%C3%A7%C3%A3o+exerc%C3%ADcios', descricao: 'Exercícios resolvidos' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Treinar' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'logica-sequencias': {
    apostilas: [
      { titulo: 'Apostila Raciocínio Lógico', url: 'https://www.google.com/search?q=apostila+racioc%C3%ADnio+l%C3%B3gico+sequ%C3%AAncias+pdf', descricao: 'Material didático' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Raciocínio Lógico Completo', url: 'https://www.youtube.com/results?search_query=racioc%C3%ADnio+l%C3%B3gico+concurso+curso+completo', descricao: '✅ Do básico ao avançado' },
      { titulo: 'Sequências Lógicas - Aulas', url: 'https://www.youtube.com/results?search_query=sequ%C3%AAncias+l%C3%B3gicas+concurso', descricao: 'Números, letras, figuras' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'windows-basico': {
    apostilas: [
      { titulo: 'Apostila Windows', url: 'https://www.google.com/search?q=apostila+windows+b%C3%A1sico+concurso+pdf', descricao: 'Material completo' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Informática para Concursos', url: 'https://www.youtube.com/results?search_query=inform%C3%A1tica+concurso+curso+completo+gratuito', descricao: '✅ Windows, Word, Excel, Internet' },
      { titulo: 'Windows 10/11 - Curso Básico', url: 'https://www.youtube.com/results?search_query=windows+10+11+curso+b%C3%A1sico+completo', descricao: 'Aulas gratuitas' },
    ],
    questoes: [
      { titulo: 'Simulados Informática', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'word-basico': {
    apostilas: [
      { titulo: 'Apostila Word', url: 'https://www.google.com/search?q=apostila+word+concurso+pdf', descricao: 'Material didático' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Word para Concursos', url: 'https://www.youtube.com/results?search_query=word+concurso+curso+completo', descricao: '✅ Do básico ao avançado' },
      { titulo: 'Word - Funções Mais Cobradas', url: 'https://www.youtube.com/results?search_query=word+fun%C3%A7%C3%B5es+concurso', descricao: 'O que mais cai em provas' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Treinar' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'excel-basico': {
    apostilas: [
      { titulo: 'Apostila Excel', url: 'https://www.google.com/search?q=apostila+excel+concurso+pdf', descricao: 'Material completo' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Excel para Concursos', url: 'https://www.youtube.com/results?search_query=excel+concurso+curso+completo', descricao: '✅ Fórmulas e funções' },
      { titulo: 'Excel Básico - Curso Completo', url: 'https://www.youtube.com/results?search_query=excel+b%C3%A1sico+curso+completo+gratuito', descricao: 'Do zero' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'internet-basico': {
    apostilas: [
      { titulo: 'Apostila Internet e Navegadores', url: 'https://www.google.com/search?q=apostila+internet+navegadores+concurso+pdf', descricao: 'Material' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Internet para Concursos', url: 'https://www.youtube.com/results?search_query=internet+navegadores+concurso+curso', descricao: '✅ Chrome, Edge, Firefox' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'atualidades-brasil': {
    apostilas: [
      { titulo: 'Resumos de Atualidades', url: 'https://www.google.com/search?q=atualidades+brasil+concurso+resumo+pdf', descricao: 'Buscar resumos' },
    ],
    videoaulas: [
      { titulo: '📺 Canal de Atualidades para Concursos', url: 'https://www.youtube.com/results?search_query=atualidades+concurso+2024+2025', descricao: '✅ Notícias comentadas' },
      { titulo: 'Principais Notícias do Brasil', url: 'https://www.youtube.com/results?search_query=not%C3%ADcias+brasil+atualidades+concurso', descricao: 'Resumos semanais' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões atualizadas' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'administracao-publica-basica': {
    apostilas: [
      { titulo: 'Apostila Administração Pública', url: 'https://www.google.com/search?q=apostila+administra%C3%A7%C3%A3o+p%C3%BAblica+b%C3%A1sica+pdf', descricao: 'Material introdutório' },
    ],
    videoaulas: [
      { titulo: '📺 PLAYLIST - Administração Pública', url: 'https://www.youtube.com/results?search_query=administra%C3%A7%C3%A3o+p%C3%BAblica+concurso+curso', descricao: '✅ Conceitos básicos' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'atendimento-publico': {
    apostilas: [
      { titulo: 'Apostila Atendimento ao Público', url: 'https://www.google.com/search?q=apostila+atendimento+p%C3%BAblico+concurso+pdf', descricao: 'Material completo' },
    ],
    videoaulas: [
      { titulo: '📺 Curso Atendimento ao Público', url: 'https://www.youtube.com/results?search_query=atendimento+p%C3%BAblico+concurso', descricao: '✅ Técnicas e boas práticas' },
    ],
    questoes: [
      { titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  // MATÉRIAS ÁREA ENGENHARIA
  'resistencia-materiais': {
    apostilas: [
      { titulo: 'Buscar Apostila', url: 'https://www.google.com/search?q=apostila+resist%C3%AAncia+materiais+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Curso Completo', url: 'https://www.youtube.com/results?search_query=resist%C3%AAncia+materiais+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/engenheiro/', descricao: 'Download' }],
  },
  'instalacoes-eletricas': {
    apostilas: [{ titulo: 'Buscar', url: 'https://www.google.com/search?q=apostila+instala%C3%A7%C3%B5es+el%C3%A9tricas+pdf', descricao: 'Buscar' }],
    videoaulas: [{ titulo: 'Curso', url: 'https://www.youtube.com/results?search_query=instala%C3%A7%C3%B5es+el%C3%A9tricas', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'saneamento-basico': {
    apostilas: [{ titulo: 'Buscar', url: 'https://www.google.com/search?q=apostila+saneamento+pdf', descricao: 'Buscar' }],
    videoaulas: [{ titulo: 'Curso', url: 'https://www.youtube.com/results?search_query=saneamento+b%C3%A1sico', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'legislacao-ambiental': {
    apostilas: [{ titulo: 'Lei 6.938/81', url: 'https://www.planalto.gov.br/ccivil_03/leis/l6938.htm', descricao: 'Texto oficial' }],
    videoaulas: [{ titulo: 'Curso', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+ambiental', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'autocad': {
    apostilas: [{ titulo: 'Buscar', url: 'https://www.google.com/search?q=apostila+autocad+pdf', descricao: 'Buscar' }],
    videoaulas: [{ titulo: 'AutoCAD Completo', url: 'https://www.youtube.com/results?search_query=autocad+curso+completo', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'seguranca-trabalho': {
    apostilas: [{ titulo: 'Buscar', url: 'https://www.google.com/search?q=apostila+seguran%C3%A7a+trabalho+pdf', descricao: 'Buscar' }],
    videoaulas: [{ titulo: 'Curso', url: 'https://www.youtube.com/results?search_query=seguran%C3%A7a+trabalho', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'normas-regulamentadoras': {
    apostilas: [{ titulo: 'NRs Oficiais', url: 'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/ctpp/normas-regulamentadora', descricao: 'Site oficial' }],
    videoaulas: [{ titulo: 'Curso NRs', url: 'https://www.youtube.com/results?search_query=normas+regulamentadoras', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  // MATÉRIAS ÁREA CORREIOS E LOGÍSTICA
  'codigo-postais': {
    apostilas: [
      { titulo: 'CEP - Código de Endereçamento Postal', url: 'https://www.google.com/search?q=apostila+CEP+c%C3%B3digo+endere%C3%A7amento+postal+pdf', descricao: 'Buscar apostila' },
    ],
    videoaulas: [
      { titulo: 'Sistema CEP', url: 'https://www.youtube.com/results?search_query=CEP+c%C3%B3digo+endere%C3%A7amento+postal', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas Correios', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download' }],
  },
  'servicos-correios': {
    apostilas: [
      { titulo: 'Buscar Apostila Serviços Correios', url: 'https://www.google.com/search?q=apostila+servi%C3%A7os+correios+concurso+pdf', descricao: 'Buscar' },
      { titulo: 'Site Oficial Correios', url: 'https://www.correios.com.br/', descricao: 'Conheça os serviços' },
    ],
    videoaulas: [
      { titulo: 'Serviços dos Correios', url: 'https://www.youtube.com/results?search_query=servi%C3%A7os+correios+concurso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download' }],
  },
  'atendimento-cliente': {
    apostilas: [
      { titulo: 'Apostila Atendimento ao Cliente', url: 'https://www.google.com/search?q=apostila+atendimento+cliente+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Curso Atendimento ao Cliente', url: 'https://www.youtube.com/results?search_query=atendimento+cliente+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'vendas-tecnicas': {
    apostilas: [
      { titulo: 'Apostila Técnicas de Vendas', url: 'https://www.google.com/search?q=apostila+t%C3%A9cnicas+vendas+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Técnicas de Vendas', url: 'https://www.youtube.com/results?search_query=t%C3%A9cnicas+vendas+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'operacoes-logisticas': {
    apostilas: [
      { titulo: 'Apostila Operações Logísticas', url: 'https://www.google.com/search?q=apostila+opera%C3%A7%C3%B5es+log%C3%ADsticas+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Operações Logísticas', url: 'https://www.youtube.com/results?search_query=opera%C3%A7%C3%B5es+log%C3%ADsticas+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'gestao-cadeia-suprimentos': {
    apostilas: [
      { titulo: 'Apostila Supply Chain', url: 'https://www.google.com/search?q=apostila+gest%C3%A3o+cadeia+suprimentos+supply+chain+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Supply Chain Management', url: 'https://www.youtube.com/results?search_query=gest%C3%A3o+cadeia+suprimentos+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'logistica-transporte': {
    apostilas: [
      { titulo: 'Apostila Logística e Transporte', url: 'https://www.google.com/search?q=apostila+log%C3%ADstica+transporte+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Logística e Transporte', url: 'https://www.youtube.com/results?search_query=log%C3%ADstica+transporte+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'armazenagem': {
    apostilas: [
      { titulo: 'Apostila Armazenagem', url: 'https://www.google.com/search?q=apostila+armazenagem+distribui%C3%A7%C3%A3o+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Armazenagem e Distribuição', url: 'https://www.youtube.com/results?search_query=armazenagem+distribui%C3%A7%C3%A3o+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'gestao-estoques': {
    apostilas: [
      { titulo: 'Apostila Gestão de Estoques', url: 'https://www.google.com/search?q=apostila+gest%C3%A3o+estoques+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Gestão de Estoques', url: 'https://www.youtube.com/results?search_query=gest%C3%A3o+estoques+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'mecanica-basica': {
    apostilas: [
      { titulo: 'Apostila Mecânica Básica', url: 'https://www.google.com/search?q=apostila+mec%C3%A2nica+b%C3%A1sica+ve%C3%ADculos+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Mecânica Básica', url: 'https://www.youtube.com/results?search_query=mec%C3%A2nica+b%C3%A1sica+automotiva', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  // MATÉRIAS ÁREA CONTROLE E FISCALIZAÇÃO
  'controle-externo': {
    apostilas: [
      { titulo: 'Apostila Controle Externo', url: 'https://www.google.com/search?q=apostila+controle+externo+TCU+TCE+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Controle Externo - Curso', url: 'https://www.youtube.com/results?search_query=controle+externo+TCU+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas TCU/TCE', url: 'https://www.pciconcursos.com.br/provas/tcu/', descricao: 'Download' }],
  },
  'controle-interno': {
    apostilas: [
      { titulo: 'Apostila Controle Interno', url: 'https://www.google.com/search?q=apostila+controle+interno+CGU+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Controle Interno - Curso', url: 'https://www.youtube.com/results?search_query=controle+interno+CGU+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas CGU', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'auditoria-governamental': {
    apostilas: [
      { titulo: 'Apostila Auditoria Governamental', url: 'https://www.google.com/search?q=apostila+auditoria+governamental+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Auditoria Governamental', url: 'https://www.youtube.com/results?search_query=auditoria+governamental+concurso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'auditoria': {
    apostilas: [
      { titulo: 'Apostila Auditoria', url: 'https://www.google.com/search?q=apostila+auditoria+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Auditoria - Curso Completo', url: 'https://www.youtube.com/results?search_query=auditoria+curso+completo', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'contabilidade-publica': {
    apostilas: [
      { titulo: 'Apostila Contabilidade Pública', url: 'https://www.google.com/search?q=apostila+contabilidade+p%C3%BAblica+concurso+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Contabilidade Pública - Curso', url: 'https://www.youtube.com/results?search_query=contabilidade+p%C3%BAblica+concurso+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'administracao-financeira': {
    apostilas: [
      { titulo: 'AFO - Apostila', url: 'https://www.google.com/search?q=apostila+AFO+administra%C3%A7%C3%A3o+financeira+or%C3%A7ament%C3%A1ria+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'AFO - Curso Completo', url: 'https://www.youtube.com/results?search_query=AFO+administra%C3%A7%C3%A3o+financeira+or%C3%A7ament%C3%A1ria+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'legislacao-tributaria-municipal': {
    apostilas: [
      { titulo: 'Buscar por Município', url: 'https://www.google.com/search?q=legisla%C3%A7%C3%A3o+tribut%C3%A1ria+municipal+pdf', descricao: 'Buscar apostila' },
    ],
    videoaulas: [
      { titulo: 'Legislação Tributária Municipal', url: 'https://www.youtube.com/results?search_query=legisla%C3%A7%C3%A3o+tribut%C3%A1ria+municipal', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  // MATÉRIAS ENEM E VESTIBULARES
  'redacao-enem': {
    apostilas: [
      { titulo: 'Apostila Redação ENEM', url: 'https://www.google.com/search?q=apostila+reda%C3%A7%C3%A3o+ENEM+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 REDAÇÃO ENEM - Curso Completo', url: 'https://www.youtube.com/results?search_query=reda%C3%A7%C3%A3o+ENEM+curso+completo', descricao: '✅ Do zero à nota 1000' },
      { titulo: 'Competências da Redação ENEM', url: 'https://www.youtube.com/results?search_query=compet%C3%AAncias+reda%C3%A7%C3%A3o+ENEM', descricao: 'As 5 competências' },
    ],
    questoes: [{ titulo: 'Temas de Redação', url: 'https://www.google.com/search?q=temas+reda%C3%A7%C3%A3o+ENEM', descricao: 'Praticar' }],
    provas: [{ titulo: 'Provas ENEM', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem', descricao: 'Site oficial INEP' }],
  },
  'linguagens-enem': {
    apostilas: [
      { titulo: 'Apostila Linguagens ENEM', url: 'https://www.google.com/search?q=apostila+linguagens+ENEM+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Linguagens ENEM - Curso', url: 'https://www.youtube.com/results?search_query=linguagens+ENEM+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Questões ENEM', url: 'https://www.google.com/search?q=quest%C3%B5es+ENEM+linguagens', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem', descricao: 'INEP' }],
  },
  'ciencias-humanas-enem': {
    apostilas: [
      { titulo: 'Apostila Humanas ENEM', url: 'https://www.google.com/search?q=apostila+ci%C3%AAncias+humanas+ENEM+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Ciências Humanas ENEM', url: 'https://www.youtube.com/results?search_query=ci%C3%AAncias+humanas+ENEM+curso', descricao: 'História, Geografia, Filosofia, Sociologia' },
    ],
    questoes: [{ titulo: 'Questões', url: 'https://www.google.com/search?q=quest%C3%B5es+ENEM+humanas', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem', descricao: 'INEP' }],
  },
  'ciencias-natureza-enem': {
    apostilas: [
      { titulo: 'Apostila Natureza ENEM', url: 'https://www.google.com/search?q=apostila+ci%C3%AAncias+natureza+ENEM+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Ciências da Natureza ENEM', url: 'https://www.youtube.com/results?search_query=ci%C3%AAncias+natureza+ENEM+curso', descricao: 'Física, Química, Biologia' },
    ],
    questoes: [{ titulo: 'Questões', url: 'https://www.google.com/search?q=quest%C3%B5es+ENEM+natureza', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem', descricao: 'INEP' }],
  },
  'matematica-enem': {
    apostilas: [
      { titulo: 'Apostila Matemática ENEM', url: 'https://www.google.com/search?q=apostila+matem%C3%A1tica+ENEM+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Matemática ENEM - Curso Completo', url: 'https://www.youtube.com/results?search_query=matem%C3%A1tica+ENEM+curso+completo', descricao: 'Todos os conteúdos' },
    ],
    questoes: [{ titulo: 'Questões', url: 'https://www.google.com/search?q=quest%C3%B5es+ENEM+matem%C3%A1tica', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem', descricao: 'INEP' }],
  },
  'redacao-vestibular': {
    apostilas: [
      { titulo: 'Apostila Redação Vestibular', url: 'https://www.google.com/search?q=apostila+reda%C3%A7%C3%A3o+vestibular+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Redação Vestibular', url: 'https://www.youtube.com/results?search_query=reda%C3%A7%C3%A3o+vestibular+curso', descricao: 'Técnicas e modelos' },
    ],
    questoes: [{ titulo: 'Temas', url: 'https://www.google.com/search?q=temas+reda%C3%A7%C3%A3o+vestibular', descricao: 'Praticar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.google.com/search?q=provas+vestibular', descricao: 'Buscar' }],
  },
  'fisica': {
    apostilas: [
      { titulo: 'Apostila Física', url: 'https://www.google.com/search?q=apostila+f%C3%ADsica+vestibular+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Física - Curso Completo', url: 'https://www.youtube.com/results?search_query=f%C3%ADsica+vestibular+curso+completo', descricao: 'Mecânica, Eletricidade, Óptica...' },
    ],
    questoes: [{ titulo: 'Exercícios', url: 'https://www.google.com/search?q=exerc%C3%ADcios+f%C3%ADsica+vestibular', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.google.com/search?q=provas+f%C3%ADsica+vestibular', descricao: 'Buscar' }],
  },
  'quimica': {
    apostilas: [
      { titulo: 'Apostila Química', url: 'https://www.google.com/search?q=apostila+qu%C3%ADmica+vestibular+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Química - Curso Completo', url: 'https://www.youtube.com/results?search_query=qu%C3%ADmica+vestibular+curso+completo', descricao: 'Geral, Inorgânica, Orgânica' },
    ],
    questoes: [{ titulo: 'Exercícios', url: 'https://www.google.com/search?q=exerc%C3%ADcios+qu%C3%ADmica+vestibular', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.google.com/search?q=provas+qu%C3%ADmica+vestibular', descricao: 'Buscar' }],
  },
  'biologia': {
    apostilas: [
      { titulo: 'Apostila Biologia', url: 'https://www.google.com/search?q=apostila+biologia+vestibular+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Biologia - Curso Completo', url: 'https://www.youtube.com/results?search_query=biologia+vestibular+curso+completo', descricao: 'Citologia, Genética, Ecologia...' },
    ],
    questoes: [{ titulo: 'Exercícios', url: 'https://www.google.com/search?q=exerc%C3%ADcios+biologia+vestibular', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.google.com/search?q=provas+biologia+vestibular', descricao: 'Buscar' }],
  },
  'historia-vestibular': {
    apostilas: [
      { titulo: 'Apostila História', url: 'https://www.google.com/search?q=apostila+hist%C3%B3ria+vestibular+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 História - Curso', url: 'https://www.youtube.com/results?search_query=hist%C3%B3ria+vestibular+curso', descricao: 'Brasil e Geral' },
    ],
    questoes: [{ titulo: 'Exercícios', url: 'https://www.google.com/search?q=exerc%C3%ADcios+hist%C3%B3ria+vestibular', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.google.com/search?q=provas+hist%C3%B3ria+vestibular', descricao: 'Buscar' }],
  },
  'geografia-vestibular': {
    apostilas: [
      { titulo: 'Apostila Geografia', url: 'https://www.google.com/search?q=apostila+geografia+vestibular+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: '📺 Geografia - Curso', url: 'https://www.youtube.com/results?search_query=geografia+vestibular+curso', descricao: 'Física e Humana' },
    ],
    questoes: [{ titulo: 'Exercícios', url: 'https://www.google.com/search?q=exerc%C3%ADcios+geografia+vestibular', descricao: 'Treinar' }],
    provas: [{ titulo: 'Provas', url: 'https://www.google.com/search?q=provas+geografia+vestibular', descricao: 'Buscar' }],
  },
  // MATÉRIAS ÁREA LEGISLATIVA
  'processo-legislativo': {
    apostilas: [
      { titulo: 'Apostila Processo Legislativo', url: 'https://www.google.com/search?q=apostila+processo+legislativo+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Processo Legislativo - Curso', url: 'https://www.youtube.com/results?search_query=processo+legislativo+curso', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas Câmara/Senado', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'regimento-interno-camara': {
    apostilas: [
      { titulo: 'Regimento Interno - Câmara', url: 'https://www2.camara.leg.br/atividade-legislativa/legislacao/regimento-interno-da-camara-dos-deputados', descricao: 'Site oficial' },
    ],
    videoaulas: [
      { titulo: 'Regimento Interno Câmara', url: 'https://www.youtube.com/results?search_query=regimento+interno+c%C3%A2mara+deputados', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/camara-deputados/', descricao: 'Download' }],
  },
  'regimento-interno-senado': {
    apostilas: [
      { titulo: 'Regimento Interno - Senado', url: 'https://www25.senado.leg.br/web/atividade/regimento-interno', descricao: 'Site oficial' },
    ],
    videoaulas: [
      { titulo: 'Regimento Interno Senado', url: 'https://www.youtube.com/results?search_query=regimento+interno+senado+federal', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/senado/', descricao: 'Download' }],
  },
  'processo-legislativo-estadual': {
    apostilas: [
      { titulo: 'Buscar por Estado', url: 'https://www.google.com/search?q=apostila+processo+legislativo+estadual+pdf', descricao: 'Buscar' },
    ],
    videoaulas: [
      { titulo: 'Processo Legislativo Estadual', url: 'https://www.youtube.com/results?search_query=processo+legislativo+estadual', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'regimento-interno-assembleia': {
    apostilas: [
      { titulo: 'Buscar Regimento da Assembleia', url: 'https://www.google.com/search?q=regimento+interno+assembleia+legislativa', descricao: 'Por estado' },
    ],
    videoaulas: [
      { titulo: 'Regimento Interno Assembleia', url: 'https://www.youtube.com/results?search_query=regimento+interno+assembleia+legislativa', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'lei-organica-municipal': {
    apostilas: [
      { titulo: 'Buscar Lei Orgânica', url: 'https://www.google.com/search?q=lei+org%C3%A2nica+municipal', descricao: 'Por município' },
    ],
    videoaulas: [
      { titulo: 'Lei Orgânica Municipal', url: 'https://www.youtube.com/results?search_query=lei+org%C3%A2nica+municipal', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  'regimento-interno-camara-municipal': {
    apostilas: [
      { titulo: 'Buscar Regimento', url: 'https://www.google.com/search?q=regimento+interno+c%C3%A2mara+municipal', descricao: 'Por município' },
    ],
    videoaulas: [
      { titulo: 'Regimento Câmara Municipal', url: 'https://www.youtube.com/results?search_query=regimento+c%C3%A2mara+municipal', descricao: 'YouTube' },
    ],
    questoes: [{ titulo: 'Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Questões' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' }],
  },
  // BANCO DE QUESTÕES - LINKS POR BANCA E MATÉRIA
  'questoes-cebraspe-portugues': {
    apostilas: [{ titulo: 'Questões Comentadas', url: 'https://www.google.com/search?q=quest%C3%B5es+CEBRASPE+portugu%C3%AAs+pdf', descricao: 'Buscar' }],
    videoaulas: [{ titulo: '📺 Resolução de Questões', url: 'https://www.youtube.com/results?search_query=quest%C3%B5es+CEBRASPE+portugu%C3%AAs', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Banco CEBRASPE', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/cebraspe', descricao: 'QConcursos' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/cebraspe/', descricao: 'Download' }],
  },
  'questoes-fcc-portugues': {
    apostilas: [{ titulo: 'Questões FCC', url: 'https://www.google.com/search?q=quest%C3%B5es+FCC+portugu%C3%AAs+pdf', descricao: 'Buscar' }],
    videoaulas: [{ titulo: '📺 Resolução FCC', url: 'https://www.youtube.com/results?search_query=quest%C3%B5es+FCC+portugu%C3%AAs', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Banco FCC', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/fcc', descricao: 'QConcursos' }],
    provas: [{ titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/fcc/', descricao: 'Download' }],
  },
  'simulado-policial': {
    apostilas: [{ titulo: 'Simulados Gratuitos', url: 'https://www.google.com/search?q=simulado+carreira+policial+gratuito', descricao: 'Buscar' }],
    videoaulas: [{ titulo: '📺 Dicas para Simulados', url: 'https://www.youtube.com/results?search_query=como+fazer+simulado+concurso', descricao: 'YouTube' }],
    questoes: [
      { titulo: 'Simulados PCI', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Gratuito' },
      { titulo: 'QConcursos', url: 'https://www.qconcursos.com/questoes-de-concursos/questoes/', descricao: 'Banco de questões' },
    ],
    provas: [{ titulo: 'Provas Policiais', url: 'https://www.pciconcursos.com.br/provas/policia/', descricao: 'Download' }],
  },
  'provas-federais': {
    apostilas: [{ titulo: 'Estudar Provas Anteriores', url: 'https://www.google.com/search?q=provas+anteriores+concursos+federais', descricao: 'Dicas' }],
    videoaulas: [{ titulo: '📺 Como Estudar por Provas', url: 'https://www.youtube.com/results?search_query=como+estudar+provas+anteriores+concurso', descricao: 'YouTube' }],
    questoes: [{ titulo: 'Questões Federais', url: 'https://www.qconcursos.com/questoes-de-concursos/', descricao: 'Buscar' }],
    provas: [
      { titulo: 'PCI Concursos', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
      { titulo: 'Provas Federais', url: 'https://www.google.com/search?q=download+provas+concursos+federais', descricao: 'Buscar' },
    ],
  },
};

// Links de Editais e Provas por cargo
const editaisProvas = {
  'pf-agente': {
    editais: [
      { titulo: 'Editais PF - Site Oficial', url: 'https://www.gov.br/pf/pt-br/acesso-a-informacao/servidores/concursos', descricao: 'Portal oficial da PF' },
    ],
    provas: [
      { titulo: 'Provas Anteriores PF - Download', url: 'https://www.pciconcursos.com.br/provas/policia-federal/', descricao: 'Todas as provas anteriores' },
    ],
  },
  'pf-escrivao': {
    editais: [
      { titulo: 'Editais PF - Site Oficial', url: 'https://www.gov.br/pf/pt-br/acesso-a-informacao/servidores/concursos', descricao: 'Portal oficial da PF' },
    ],
    provas: [
      { titulo: 'Provas Anteriores PF - Download', url: 'https://www.pciconcursos.com.br/provas/policia-federal/', descricao: 'Todas as provas anteriores' },
    ],
  },
  'prf': {
    editais: [
      { titulo: 'Editais PRF - Site Oficial', url: 'https://www.gov.br/prf/pt-br', descricao: 'Portal oficial da PRF' },
    ],
    provas: [
      { titulo: 'Provas Anteriores PRF - Download', url: 'https://www.pciconcursos.com.br/provas/policia-rodoviaria-federal/', descricao: 'Todas as provas anteriores' },
    ],
  },
  'pc': {
    editais: [
      { titulo: 'Concursos Polícia Civil - Todos Estados', url: 'https://www.pciconcursos.com.br/concursos/policia-civil/', descricao: 'Editais por estado' },
    ],
    provas: [
      { titulo: 'Provas Anteriores PC - Download', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Buscar por estado' },
    ],
  },
  'pm': {
    editais: [
      { titulo: 'Concursos Polícia Militar - Todos Estados', url: 'https://www.pciconcursos.com.br/concursos/policia-militar/', descricao: 'Editais por estado' },
    ],
    provas: [
      { titulo: 'Provas Anteriores PM - Download', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Buscar por estado' },
    ],
  },
  'policia-penal': {
    editais: [
      { titulo: 'Concursos Polícia Penal - Todos Estados', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores - Download', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Buscar por cargo' },
    ],
  },
  // CARREIRAS MILITARES
  'espcex': {
    editais: [
      { titulo: 'Editais EsPCEx - Site Oficial', url: 'https://www.espcex.eb.mil.br/', descricao: 'Portal oficial da EsPCEx' },
      { titulo: 'Concursos Exército', url: 'https://www.pciconcursos.com.br/concursos/exercito/', descricao: 'Editais do Exército' },
    ],
    provas: [
      { titulo: 'Provas Anteriores EsPCEx', url: 'https://www.pciconcursos.com.br/provas/exercito/', descricao: 'Download gratuito' },
    ],
  },
  'esa': {
    editais: [
      { titulo: 'Editais ESA - Site Oficial', url: 'https://www.esa.eb.mil.br/', descricao: 'Portal oficial da ESA' },
      { titulo: 'Concursos Exército', url: 'https://www.pciconcursos.com.br/concursos/exercito/', descricao: 'Editais do Exército' },
    ],
    provas: [
      { titulo: 'Provas Anteriores ESA', url: 'https://www.pciconcursos.com.br/provas/exercito/', descricao: 'Download gratuito' },
    ],
  },
  'eear': {
    editais: [
      { titulo: 'Editais EEAR - Site Oficial', url: 'https://ingresso.eear.fab.mil.br/', descricao: 'Portal oficial da EEAR' },
      { titulo: 'Concursos Aeronáutica', url: 'https://www.pciconcursos.com.br/concursos/aeronautica/', descricao: 'Editais da Aeronáutica' },
    ],
    provas: [
      { titulo: 'Provas Anteriores EEAR', url: 'https://www.pciconcursos.com.br/provas/aeronautica/', descricao: 'Download gratuito' },
    ],
  },
  'eam': {
    editais: [
      { titulo: 'Editais Marinha - Site Oficial', url: 'https://www.inscricao.marinha.mil.br/', descricao: 'Portal de inscrições da Marinha' },
      { titulo: 'Concursos Marinha', url: 'https://www.pciconcursos.com.br/concursos/marinha/', descricao: 'Editais da Marinha' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Marinha', url: 'https://www.pciconcursos.com.br/provas/marinha/', descricao: 'Download gratuito' },
    ],
  },
  'fuzileiro-naval': {
    editais: [
      { titulo: 'Editais Fuzileiro Naval - Site Oficial', url: 'https://www.inscricao.marinha.mil.br/', descricao: 'Portal de inscrições da Marinha' },
      { titulo: 'Concursos Marinha', url: 'https://www.pciconcursos.com.br/concursos/marinha/', descricao: 'Editais da Marinha' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Fuzileiro Naval', url: 'https://www.pciconcursos.com.br/provas/marinha/', descricao: 'Download gratuito' },
    ],
  },
  'oficial-marinha': {
    editais: [
      { titulo: 'Editais Oficial Marinha - Site Oficial', url: 'https://www.inscricao.marinha.mil.br/', descricao: 'Portal de inscrições da Marinha' },
      { titulo: 'Concursos Marinha', url: 'https://www.pciconcursos.com.br/concursos/marinha/', descricao: 'Editais da Marinha' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Marinha', url: 'https://www.pciconcursos.com.br/provas/marinha/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS FISCAIS
  'auditor-receita-federal': {
    editais: [
      { titulo: 'Editais Receita Federal - Site Oficial', url: 'https://www.gov.br/receitafederal/pt-br', descricao: 'Portal oficial da Receita Federal' },
      { titulo: 'Concursos Receita Federal', url: 'https://www.pciconcursos.com.br/concursos/receita-federal/', descricao: 'Editais da Receita Federal' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Receita Federal', url: 'https://www.pciconcursos.com.br/provas/receita-federal/', descricao: 'Download gratuito' },
    ],
  },
  'analista-tributario-rf': {
    editais: [
      { titulo: 'Editais Receita Federal - Site Oficial', url: 'https://www.gov.br/receitafederal/pt-br', descricao: 'Portal oficial da Receita Federal' },
      { titulo: 'Concursos Receita Federal', url: 'https://www.pciconcursos.com.br/concursos/receita-federal/', descricao: 'Editais da Receita Federal' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Receita Federal', url: 'https://www.pciconcursos.com.br/provas/receita-federal/', descricao: 'Download gratuito' },
    ],
  },
  'auditor-sefaz': {
    editais: [
      { titulo: 'Concursos SEFAZ - Todos Estados', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar SEFAZ + estado' },
    ],
    provas: [
      { titulo: 'Provas Anteriores SEFAZ', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Buscar por estado' },
    ],
  },
  'auditor-iss': {
    editais: [
      { titulo: 'Concursos ISS - Municípios', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar ISS + cidade' },
    ],
    provas: [
      { titulo: 'Provas Anteriores ISS', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Buscar por município' },
    ],
  },
  'fiscal-tributos': {
    editais: [
      { titulo: 'Concursos Fiscal de Tributos', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar fiscal + estado/cidade' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-receita-federal': {
    editais: [
      { titulo: 'Cargo Extinto - Verificar Novas Carreiras', url: 'https://www.gov.br/receitafederal/pt-br', descricao: 'Portal oficial da Receita Federal' },
    ],
    provas: [
      { titulo: 'Provas Históricas', url: 'https://www.pciconcursos.com.br/provas/receita-federal/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS BANCÍRIAS
  'escriturario-bb': {
    editais: [
      { titulo: 'Editais Banco do Brasil - Site Oficial', url: 'https://www.bb.com.br/site/concurso-bb/', descricao: 'Portal oficial do BB' },
      { titulo: 'Concursos Banco do Brasil', url: 'https://www.pciconcursos.com.br/concursos/banco-do-brasil/', descricao: 'Editais do BB' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BB', url: 'https://www.pciconcursos.com.br/provas/banco-do-brasil/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-caixa': {
    editais: [
      { titulo: 'Editais Caixa - Site Oficial', url: 'https://www.caixa.gov.br/sobre-a-caixa/trabalhe-na-caixa/', descricao: 'Portal oficial da Caixa' },
      { titulo: 'Concursos Caixa', url: 'https://www.pciconcursos.com.br/concursos/caixa-economica-federal/', descricao: 'Editais da Caixa' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Caixa', url: 'https://www.pciconcursos.com.br/provas/caixa-economica-federal/', descricao: 'Download gratuito' },
    ],
  },
  'analista-bndes': {
    editais: [
      { titulo: 'Editais BNDES - Site Oficial', url: 'https://www.bndes.gov.br/wps/portal/site/home/quem-somos/trabalhar-no-bndes', descricao: 'Portal oficial do BNDES' },
      { titulo: 'Concursos BNDES', url: 'https://www.pciconcursos.com.br/concursos/bndes/', descricao: 'Editais do BNDES' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BNDES', url: 'https://www.pciconcursos.com.br/provas/bndes/', descricao: 'Download gratuito' },
    ],
  },
  'analista-bacen': {
    editais: [
      { titulo: 'Editais Banco Central - Site Oficial', url: 'https://www.bcb.gov.br/acessoinformacao/concursospublicos', descricao: 'Portal oficial do BACEN' },
      { titulo: 'Concursos BACEN', url: 'https://www.pciconcursos.com.br/concursos/banco-central/', descricao: 'Editais do Banco Central' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BACEN', url: 'https://www.pciconcursos.com.br/provas/banco-central/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-bacen': {
    editais: [
      { titulo: 'Editais Banco Central - Site Oficial', url: 'https://www.bcb.gov.br/acessoinformacao/concursospublicos', descricao: 'Portal oficial do BACEN' },
      { titulo: 'Concursos BACEN', url: 'https://www.pciconcursos.com.br/concursos/banco-central/', descricao: 'Editais do Banco Central' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BACEN', url: 'https://www.pciconcursos.com.br/provas/banco-central/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-bndes': {
    editais: [
      { titulo: 'Editais BNDES - Site Oficial', url: 'https://www.bndes.gov.br/wps/portal/site/home/quem-somos/trabalhar-no-bndes', descricao: 'Portal oficial do BNDES' },
      { titulo: 'Concursos BNDES', url: 'https://www.pciconcursos.com.br/concursos/bndes/', descricao: 'Editais do BNDES' },
    ],
    provas: [
      { titulo: 'Provas Anteriores BNDES', url: 'https://www.pciconcursos.com.br/provas/bndes/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS JURÍDICAS
  'juiz-estadual': {
    editais: [
      { titulo: 'Concursos Magistratura por Estado', url: 'https://www.pciconcursos.com.br/concursos/magistratura/', descricao: 'Editais de Juiz por estado' },
      { titulo: 'CNJ - Conselho Nacional de Justiça', url: 'https://www.cnj.jus.br/', descricao: 'Portal oficial do CNJ' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Magistratura', url: 'https://www.pciconcursos.com.br/provas/magistratura/', descricao: 'Download gratuito' },
    ],
  },
  'promotor-mp': {
    editais: [
      { titulo: 'Concursos Ministério Público por Estado', url: 'https://www.pciconcursos.com.br/concursos/ministerio-publico/', descricao: 'Editais de Promotor por estado' },
      { titulo: 'CNMP - Conselho Nacional do MP', url: 'https://www.cnmp.mp.br/', descricao: 'Portal oficial do CNMP' },
    ],
    provas: [
      { titulo: 'Provas Anteriores MP', url: 'https://www.pciconcursos.com.br/provas/ministerio-publico/', descricao: 'Download gratuito' },
    ],
  },
  'defensor-publico': {
    editais: [
      { titulo: 'Concursos Defensoria por Estado', url: 'https://www.pciconcursos.com.br/concursos/defensoria/', descricao: 'Editais de Defensor por estado' },
      { titulo: 'DPU - Defensoria Pública da União', url: 'https://www.dpu.def.br/', descricao: 'Portal oficial da DPU' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Defensoria', url: 'https://www.pciconcursos.com.br/provas/defensoria/', descricao: 'Download gratuito' },
    ],
  },
  'analista-judiciario': {
    editais: [
      { titulo: 'Concursos Tribunais de Justiça', url: 'https://www.pciconcursos.com.br/concursos/tribunais/', descricao: 'Editais de TJ, TRF, TRT' },
      { titulo: 'CNJ - Conselho Nacional de Justiça', url: 'https://www.cnj.jus.br/', descricao: 'Portal oficial do CNJ' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Tribunais', url: 'https://www.pciconcursos.com.br/provas/tribunais/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-judiciario': {
    editais: [
      { titulo: 'Concursos Tribunais de Justiça', url: 'https://www.pciconcursos.com.br/concursos/tribunais/', descricao: 'Editais de TJ, TRF, TRT' },
      { titulo: 'CNJ - Conselho Nacional de Justiça', url: 'https://www.cnj.jus.br/', descricao: 'Portal oficial do CNJ' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Tribunais', url: 'https://www.pciconcursos.com.br/provas/tribunais/', descricao: 'Download gratuito' },
    ],
  },
  'analista-mpu': {
    editais: [
      { titulo: 'MPU - Ministério Público da União', url: 'https://www.mpu.mp.br/', descricao: 'Portal oficial do MPU' },
      { titulo: 'Concursos MPU', url: 'https://www.pciconcursos.com.br/concursos/mpu/', descricao: 'Editais do MPU' },
    ],
    provas: [
      { titulo: 'Provas Anteriores MPU', url: 'https://www.pciconcursos.com.br/provas/mpu/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS ADMINISTRATIVAS
  'tecnico-inss': {
    editais: [
      { titulo: 'INSS - Site Oficial', url: 'https://www.gov.br/inss/pt-br', descricao: 'Portal oficial do INSS' },
      { titulo: 'Concursos INSS', url: 'https://www.pciconcursos.com.br/concursos/inss/', descricao: 'Editais do INSS' },
    ],
    provas: [
      { titulo: 'Provas Anteriores INSS', url: 'https://www.pciconcursos.com.br/provas/inss/', descricao: 'Download gratuito' },
    ],
  },
  'analista-inss': {
    editais: [
      { titulo: 'INSS - Site Oficial', url: 'https://www.gov.br/inss/pt-br', descricao: 'Portal oficial do INSS' },
      { titulo: 'Concursos INSS', url: 'https://www.pciconcursos.com.br/concursos/inss/', descricao: 'Editais do INSS' },
    ],
    provas: [
      { titulo: 'Provas Anteriores INSS', url: 'https://www.pciconcursos.com.br/provas/inss/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-tre': {
    editais: [
      { titulo: 'TSE - Tribunal Superior Eleitoral', url: 'https://www.tse.jus.br/', descricao: 'Portal oficial do TSE' },
      { titulo: 'Concursos TRE por Estado', url: 'https://www.pciconcursos.com.br/concursos/tre/', descricao: 'Editais de TRE' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TRE', url: 'https://www.pciconcursos.com.br/provas/tre/', descricao: 'Download gratuito' },
    ],
  },
  'analista-tre': {
    editais: [
      { titulo: 'TSE - Tribunal Superior Eleitoral', url: 'https://www.tse.jus.br/', descricao: 'Portal oficial do TSE' },
      { titulo: 'Concursos TRE por Estado', url: 'https://www.pciconcursos.com.br/concursos/tre/', descricao: 'Editais de TRE' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TRE', url: 'https://www.pciconcursos.com.br/provas/tre/', descricao: 'Download gratuito' },
    ],
  },
  'agente-correios': {
    editais: [
      { titulo: 'Correios - Site Oficial', url: 'https://www.correios.com.br/', descricao: 'Portal oficial dos Correios' },
      { titulo: 'Concursos Correios', url: 'https://www.pciconcursos.com.br/concursos/correios/', descricao: 'Editais dos Correios' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Correios', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download gratuito' },
    ],
  },
  'analista-correios': {
    editais: [
      { titulo: 'Correios - Site Oficial', url: 'https://www.correios.com.br/', descricao: 'Portal oficial dos Correios' },
      { titulo: 'Concursos Correios', url: 'https://www.pciconcursos.com.br/concursos/correios/', descricao: 'Editais dos Correios' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Correios', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download gratuito' },
    ],
  },
  'recenseador-ibge': {
    editais: [
      { titulo: 'IBGE - Site Oficial', url: 'https://www.ibge.gov.br/', descricao: 'Portal oficial do IBGE' },
      { titulo: 'Concursos IBGE', url: 'https://www.pciconcursos.com.br/concursos/ibge/', descricao: 'Editais do IBGE' },
    ],
    provas: [
      { titulo: 'Provas Anteriores IBGE', url: 'https://www.pciconcursos.com.br/provas/ibge/', descricao: 'Download gratuito' },
    ],
  },
  'agente-ibge': {
    editais: [
      { titulo: 'IBGE - Site Oficial', url: 'https://www.ibge.gov.br/', descricao: 'Portal oficial do IBGE' },
      { titulo: 'Concursos IBGE', url: 'https://www.pciconcursos.com.br/concursos/ibge/', descricao: 'Editais do IBGE' },
    ],
    provas: [
      { titulo: 'Provas Anteriores IBGE', url: 'https://www.pciconcursos.com.br/provas/ibge/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-tcu': {
    editais: [
      { titulo: 'TCU - Site Oficial', url: 'https://portal.tcu.gov.br/', descricao: 'Portal oficial do TCU' },
      { titulo: 'Concursos TCU', url: 'https://www.pciconcursos.com.br/concursos/tcu/', descricao: 'Editais do TCU' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TCU', url: 'https://www.pciconcursos.com.br/provas/tcu/', descricao: 'Download gratuito' },
    ],
  },
  'auditor-tcu': {
    editais: [
      { titulo: 'TCU - Site Oficial', url: 'https://portal.tcu.gov.br/', descricao: 'Portal oficial do TCU' },
      { titulo: 'Concursos TCU', url: 'https://www.pciconcursos.com.br/concursos/tcu/', descricao: 'Editais do TCU' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TCU', url: 'https://www.pciconcursos.com.br/provas/tcu/', descricao: 'Download gratuito' },
    ],
  },
  'analista-cgu': {
    editais: [
      { titulo: 'CGU - Site Oficial', url: 'https://www.gov.br/cgu/pt-br', descricao: 'Portal oficial da CGU' },
      { titulo: 'Concursos CGU', url: 'https://www.pciconcursos.com.br/concursos/cgu/', descricao: 'Editais da CGU' },
    ],
    provas: [
      { titulo: 'Provas Anteriores CGU', url: 'https://www.pciconcursos.com.br/provas/cgu/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-trf': {
    editais: [
      { titulo: 'CJF - Conselho da Justiça Federal', url: 'https://www.cjf.jus.br/', descricao: 'Portal oficial do CJF' },
      { titulo: 'Concursos TRF por Região', url: 'https://www.pciconcursos.com.br/concursos/trf/', descricao: 'Editais de TRF' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TRF', url: 'https://www.pciconcursos.com.br/provas/trf/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS DE EDUCAÇÃO
  'professor-educacao-basica': {
    editais: [
      { titulo: 'Concursos Professor por Estado', url: 'https://www.pciconcursos.com.br/concursos/professor/', descricao: 'Editais de Professor por estado/município' },
      { titulo: 'MEC - Ministério da Educação', url: 'https://www.gov.br/mec/pt-br', descricao: 'Portal oficial do MEC' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Professor', url: 'https://www.pciconcursos.com.br/provas/professor/', descricao: 'Download gratuito' },
    ],
  },
  'professor-ebtt': {
    editais: [
      { titulo: 'Concursos Institutos Federais', url: 'https://www.pciconcursos.com.br/concursos/if/', descricao: 'Editais de IFs por estado' },
      { titulo: 'Portal da Rede Federal', url: 'http://portal.mec.gov.br/rede-federal-inicial/', descricao: 'Portal oficial' },
    ],
    provas: [
      { titulo: 'Provas Anteriores IF', url: 'https://www.pciconcursos.com.br/provas/if/', descricao: 'Download gratuito' },
    ],
  },
  'professor-magisteio-superior': {
    editais: [
      { titulo: 'Concursos Universidades Federais', url: 'https://www.pciconcursos.com.br/concursos/universidade/', descricao: 'Editais por universidade' },
      { titulo: 'MEC - Educação Superior', url: 'https://www.gov.br/mec/pt-br/acesso-a-informacao/institucional/secretarias/secretaria-de-educacao-superior', descricao: 'Portal oficial' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Universidades', url: 'https://www.pciconcursos.com.br/provas/universidade/', descricao: 'Download gratuito' },
    ],
  },
  'pedagogo': {
    editais: [
      { titulo: 'Concursos Pedagogo', url: 'https://www.pciconcursos.com.br/concursos/pedagogo/', descricao: 'Editais de Pedagogo' },
      { titulo: 'Secretarias de Educação', url: 'https://www.google.com/search?q=secretaria+educa%C3%A7%C3%A3o+concurso+pedagogo', descricao: 'Buscar por estado/município' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Pedagogo', url: 'https://www.pciconcursos.com.br/provas/pedagogo/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-assuntos-educacionais': {
    editais: [
      { titulo: 'Concursos TAE', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar editais TAE' },
      { titulo: 'Universidades e IFs', url: 'https://www.google.com/search?q=concurso+t%C3%A9cnico+assuntos+educacionais', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TAE', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'coordenador-pedagogico': {
    editais: [
      { titulo: 'Concursos Coordenador Pedagógico', url: 'https://www.pciconcursos.com.br/concursos/coordenador/', descricao: 'Editais de Coordenador' },
      { titulo: 'Prefeituras e Estados', url: 'https://www.google.com/search?q=concurso+coordenador+pedag%C3%B3gico', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Coordenador', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'orientador-educacional': {
    editais: [
      { titulo: 'Concursos Orientador Educacional', url: 'https://www.pciconcursos.com.br/concursos/orientador/', descricao: 'Editais de Orientador' },
      { titulo: 'Secretarias de Educação', url: 'https://www.google.com/search?q=concurso+orientador+educacional', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Orientador', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS DE SAÚDE
  'enfermeiro': {
    editais: [
      { titulo: 'Concursos Enfermeiro', url: 'https://www.pciconcursos.com.br/concursos/enfermeiro/', descricao: 'Editais de Enfermeiro' },
      { titulo: 'Ministério da Saúde', url: 'https://www.gov.br/saude/pt-br', descricao: 'Portal oficial' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/enfermeiro/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-enfermagem': {
    editais: [
      { titulo: 'Concursos Técnico Enfermagem', url: 'https://www.pciconcursos.com.br/concursos/tecnico-enfermagem/', descricao: 'Editais' },
      { titulo: 'Prefeituras e Hospitais', url: 'https://www.google.com/search?q=concurso+t%C3%A9cnico+enfermagem', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/tecnico-enfermagem/', descricao: 'Download gratuito' },
    ],
  },
  'agente-comunitario-saude': {
    editais: [
      { titulo: 'Concursos ACS', url: 'https://www.pciconcursos.com.br/concursos/acs/', descricao: 'Editais de ACS' },
      { titulo: 'Prefeituras', url: 'https://www.google.com/search?q=concurso+agente+comunit%C3%A1rio+sa%C3%BAde', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores ACS', url: 'https://www.pciconcursos.com.br/provas/acs/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-radiologia': {
    editais: [
      { titulo: 'Concursos Radiologia', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar editais' },
      { titulo: 'Hospitais Públicos', url: 'https://www.google.com/search?q=concurso+t%C3%A9cnico+radiologia', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  'farmaceutico': {
    editais: [
      { titulo: 'Concursos Farmacêutico', url: 'https://www.pciconcursos.com.br/concursos/farmaceutico/', descricao: 'Editais' },
      { titulo: 'Secretarias de Saúde', url: 'https://www.google.com/search?q=concurso+farmac%C3%AAutico', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/farmaceutico/', descricao: 'Download gratuito' },
    ],
  },
  'fisioterapeuta': {
    editais: [
      { titulo: 'Concursos Fisioterapeuta', url: 'https://www.pciconcursos.com.br/concursos/fisioterapeuta/', descricao: 'Editais' },
      { titulo: 'Prefeituras e Hospitais', url: 'https://www.google.com/search?q=concurso+fisioterapeuta', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/fisioterapeuta/', descricao: 'Download gratuito' },
    ],
  },
  'nutricionista': {
    editais: [
      { titulo: 'Concursos Nutricionista', url: 'https://www.pciconcursos.com.br/concursos/nutricionista/', descricao: 'Editais' },
      { titulo: 'Secretarias de Saúde', url: 'https://www.google.com/search?q=concurso+nutricionista', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/nutricionista/', descricao: 'Download gratuito' },
    ],
  },
  'psicologo': {
    editais: [
      { titulo: 'Concursos Psicólogo', url: 'https://www.pciconcursos.com.br/concursos/psicologo/', descricao: 'Editais' },
      { titulo: 'CAPS e Secretarias', url: 'https://www.google.com/search?q=concurso+psic%C3%B3logo+p%C3%BAblico', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/psicologo/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS DE TECNOLOGIA
  'analista-ti': {
    editais: [
      { titulo: 'Concursos TI', url: 'https://www.pciconcursos.com.br/concursos/ti/', descricao: 'Editais de TI' },
      { titulo: 'Diversos Órgãos', url: 'https://www.google.com/search?q=concurso+analista+TI+tecnologia', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TI', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  'analista-sistemas': {
    editais: [
      { titulo: 'Concursos Analista Sistemas', url: 'https://www.pciconcursos.com.br/concursos/analista-sistemas/', descricao: 'Editais' },
      { titulo: 'Órgãos Públicos', url: 'https://www.google.com/search?q=concurso+analista+sistemas', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  'desenvolvedor': {
    editais: [
      { titulo: 'Concursos Desenvolvedor', url: 'https://www.pciconcursos.com.br/concursos/desenvolvedor/', descricao: 'Editais' },
      { titulo: 'Vagas Públicas', url: 'https://www.google.com/search?q=concurso+desenvolvedor+programador', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  'analista-seguranca': {
    editais: [
      { titulo: 'Concursos Segurança Info', url: 'https://www.pciconcursos.com.br/concursos/seguranca-informacao/', descricao: 'Editais' },
      { titulo: 'Órgãos Públicos', url: 'https://www.google.com/search?q=concurso+seguran%C3%A7a+informa%C3%A7%C3%A3o', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  'administrador-redes': {
    editais: [
      { titulo: 'Concursos Redes', url: 'https://www.pciconcursos.com.br/concursos/redes/', descricao: 'Editais' },
      { titulo: 'Buscar Editais', url: 'https://www.google.com/search?q=concurso+administrador+redes', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  'tecnico-ti': {
    editais: [
      { titulo: 'Concursos Técnico TI', url: 'https://www.pciconcursos.com.br/concursos/tecnico-ti/', descricao: 'Editais' },
      { titulo: 'Suporte Técnico', url: 'https://www.google.com/search?q=concurso+t%C3%A9cnico+TI+suporte', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  'analista-dados': {
    editais: [
      { titulo: 'Concursos Analista Dados', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar editais' },
      { titulo: 'BI e Data Science', url: 'https://www.google.com/search?q=concurso+analista+dados+BI', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  'gestor-ti': {
    editais: [
      { titulo: 'Concursos Gestor TI', url: 'https://www.pciconcursos.com.br/concursos/gestor-ti/', descricao: 'Editais' },
      { titulo: 'Coordenador TI', url: 'https://www.google.com/search?q=concurso+gestor+coordenador+TI', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/ti/', descricao: 'Download gratuito' },
    ],
  },
  // CARREIRAS DE SEGURANÇA PÚBLICA
  'bombeiro-militar': {
    editais: [
      { titulo: 'Concursos Bombeiros por Estado', url: 'https://www.pciconcursos.com.br/concursos/bombeiro/', descricao: 'Editais de Bombeiros' },
      { titulo: 'Buscar por Estado', url: 'https://www.google.com/search?q=concurso+bombeiro+militar+estado', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Bombeiros', url: 'https://www.pciconcursos.com.br/provas/bombeiro/', descricao: 'Download gratuito' },
    ],
  },
  'bombeiro-oficial': {
    editais: [
      { titulo: 'Concursos Bombeiros Oficial', url: 'https://www.pciconcursos.com.br/concursos/bombeiro-oficial/', descricao: 'Editais Oficial' },
      { titulo: 'Buscar por Estado', url: 'https://www.google.com/search?q=concurso+bombeiro+oficial+estado', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/bombeiro/', descricao: 'Download gratuito' },
    ],
  },
  'guarda-municipal': {
    editais: [
      { titulo: 'Concursos Guarda Municipal', url: 'https://www.pciconcursos.com.br/concursos/guarda-municipal/', descricao: 'Editais por município' },
      { titulo: 'Buscar por Cidade', url: 'https://www.google.com/search?q=concurso+guarda+municipal+cidade', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/guarda-municipal/', descricao: 'Download gratuito' },
    ],
  },
  'agente-transito': {
    editais: [
      { titulo: 'Concursos Agente de Trânsito', url: 'https://www.pciconcursos.com.br/concursos/transito/', descricao: 'Editais de Trânsito' },
      { titulo: 'Buscar por Município', url: 'https://www.google.com/search?q=concurso+agente+tr%C3%A2nsito', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Trânsito', url: 'https://www.pciconcursos.com.br/provas/transito/', descricao: 'Download gratuito' },
    ],
  },
  'inspetor-transito': {
    editais: [
      { titulo: 'Concursos Inspetor Trânsito', url: 'https://www.pciconcursos.com.br/concursos/inspetor-transito/', descricao: 'Editais' },
      { titulo: 'Buscar por Município', url: 'https://www.google.com/search?q=concurso+inspetor+tr%C3%A2nsito', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/transito/', descricao: 'Download gratuito' },
    ],
  },
  'vigilante-municipal': {
    editais: [
      { titulo: 'Concursos Vigilante', url: 'https://www.pciconcursos.com.br/concursos/vigilante/', descricao: 'Editais' },
      { titulo: 'Buscar por Prefeitura', url: 'https://www.google.com/search?q=concurso+vigilante+municipal', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' },
    ],
  },
  // MATÉRIAS FUNDAMENTAIS - Orientações
  'portugues-basico': {
    editais: [
      { titulo: '📚 Português está em TODOS os concursos!', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Fundamental estudar' },
      { titulo: 'Concursos Nível Fundamental', url: 'https://www.pciconcursos.com.br/concursos/nivel-fundamental/', descricao: 'Ver editais' },
    ],
    provas: [
      { titulo: 'Provas Português', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'matematica-basica': {
    editais: [
      { titulo: '📚 Matemática em quase todos!', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Não pule!' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'raciocinio-logico-basico': {
    editais: [
      { titulo: '📚 Muito cobrado!', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Prepare-se' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'informatica-basica': {
    editais: [
      { titulo: '📚 Informática básica', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Comum' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'conhecimentos-gerais-basico': {
    editais: [
      { titulo: '📚 Atualidades', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Fique atualizado' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'nocoes-administracao': {
    editais: [
      { titulo: '📚 Cargos administrativos', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Veja editais' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'redacao-basica': {
    editais: [
      { titulo: '📚 Alguns exigem redação', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Verifique' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  // CARREIRAS EM ENGENHARIA
  'engenheiro-civil': {
    editais: [
      { titulo: 'Concursos Engenheiro Civil', url: 'https://www.pciconcursos.com.br/concursos/engenheiro-civil/', descricao: 'Editais' },
      { titulo: 'Órgãos Públicos', url: 'https://www.google.com/search?q=concurso+engenheiro+civil', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/engenheiro/', descricao: 'Download' },
    ],
  },
  'engenheiro-eletrico': {
    editais: [
      { titulo: 'Concursos Eng. Elétrico', url: 'https://www.pciconcursos.com.br/concursos/engenheiro/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/engenheiro/', descricao: 'Download' },
    ],
  },
  'engenheiro-mecanico': {
    editais: [
      { titulo: 'Concursos Eng. Mecânico', url: 'https://www.pciconcursos.com.br/concursos/engenheiro/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/engenheiro/', descricao: 'Download' },
    ],
  },
  'engenheiro-ambiental': {
    editais: [
      { titulo: 'Concursos Eng. Ambiental', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'arquiteto': {
    editais: [
      { titulo: 'Concursos Arquiteto', url: 'https://www.pciconcursos.com.br/concursos/arquiteto/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/arquiteto/', descricao: 'Download' },
    ],
  },
  'tecnico-edificacoes': {
    editais: [
      { titulo: 'Concursos Técnico Edificações', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'engenheiro-seguranca': {
    editais: [
      { titulo: 'Concursos Eng. Segurança', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  // CORREIOS E LOGÍSTICA
  'carteiro': {
    editais: [
      { titulo: 'Concurso Correios - Carteiro', url: 'https://www.pciconcursos.com.br/concursos/correios/', descricao: 'Editais Correios' },
      { titulo: 'Site Oficial Correios', url: 'https://www.correios.com.br/', descricao: 'Portal oficial' },
    ],
    provas: [
      { titulo: 'Provas Anteriores Correios', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download gratuito' },
    ],
  },
  'atendente-comercial': {
    editais: [
      { titulo: 'Concurso Correios', url: 'https://www.pciconcursos.com.br/concursos/correios/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download' },
    ],
  },
  'operador-triagem': {
    editais: [
      { titulo: 'Concurso Correios', url: 'https://www.pciconcursos.com.br/concursos/correios/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download' },
    ],
  },
  'analista-correios': {
    editais: [
      { titulo: 'Concurso Correios - Analista', url: 'https://www.pciconcursos.com.br/concursos/correios/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download' },
    ],
  },
  'motorista-correios': {
    editais: [
      { titulo: 'Concurso Correios - Motorista', url: 'https://www.pciconcursos.com.br/concursos/correios/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/correios/', descricao: 'Download' },
    ],
  },
  'engenheiro-logistica': {
    editais: [
      { titulo: 'Concursos Logística', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar editais' },
      { titulo: 'Órgãos Públicos', url: 'https://www.google.com/search?q=concurso+engenheiro+log%C3%ADstica', descricao: 'Buscar' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  // CONTROLE E FISCALIZAÇÃO
  'auditor-tcu': {
    editais: [
      { titulo: 'TCU - Site Oficial', url: 'https://portal.tcu.gov.br/concursos/', descricao: 'Portal do TCU' },
      { titulo: 'Editais TCU', url: 'https://www.pciconcursos.com.br/concursos/tcu/', descricao: 'PCI Concursos' },
    ],
    provas: [
      { titulo: 'Provas Anteriores TCU', url: 'https://www.pciconcursos.com.br/provas/tcu/', descricao: 'Download gratuito' },
    ],
  },
  'auditor-tce': {
    editais: [
      { titulo: 'Concursos TCE', url: 'https://www.pciconcursos.com.br/concursos/tribunal-contas/', descricao: 'Buscar por estado' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'analista-cgu': {
    editais: [
      { titulo: 'CGU - Site Oficial', url: 'https://www.gov.br/cgu/pt-br', descricao: 'Portal da CGU' },
      { titulo: 'Editais CGU', url: 'https://www.pciconcursos.com.br/concursos/cgu/', descricao: 'PCI Concursos' },
    ],
    provas: [
      { titulo: 'Provas Anteriores CGU', url: 'https://www.pciconcursos.com.br/provas/cgu/', descricao: 'Download' },
    ],
  },
  'auditor-fiscal': {
    editais: [
      { titulo: 'Concursos Auditor Fiscal', url: 'https://www.pciconcursos.com.br/concursos/auditor-fiscal/', descricao: 'Por município' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'controlador-interno': {
    editais: [
      { titulo: 'Concursos Controlador', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Buscar editais' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'tecnico-tcu': {
    editais: [
      { titulo: 'TCU - Técnico', url: 'https://portal.tcu.gov.br/concursos/', descricao: 'Portal oficial' },
      { titulo: 'Editais', url: 'https://www.pciconcursos.com.br/concursos/tcu/', descricao: 'PCI' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/tcu/', descricao: 'Download' },
    ],
  },
  'analista-tribunal-contas': {
    editais: [
      { titulo: 'Tribunais de Contas', url: 'https://www.pciconcursos.com.br/concursos/tribunal-contas/', descricao: 'Editais' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  // ENEM E VESTIBULARES
  'enem-completo': {
    editais: [
      { titulo: 'ENEM - Site Oficial INEP', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem', descricao: 'Inscrições e informações' },
      { titulo: 'Página do Participante', url: 'https://enem.inep.gov.br/participante/', descricao: 'Fazer inscrição' },
    ],
    provas: [
      { titulo: 'Provas Anteriores ENEM', url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos', descricao: 'Download oficial' },
    ],
  },
  'fuvest': {
    editais: [
      { titulo: 'FUVEST - Site Oficial', url: 'https://www.fuvest.br/', descricao: 'Inscrições USP' },
    ],
    provas: [
      { titulo: 'Provas Anteriores FUVEST', url: 'https://www.fuvest.br/provas-e-gabaritos/', descricao: 'Download' },
    ],
  },
  'vestibulares-federais': {
    editais: [
      { titulo: 'Buscar Vestibulares Federais', url: 'https://www.google.com/search?q=vestibular+universidade+federal', descricao: 'Por universidade' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.google.com/search?q=provas+vestibular+federal', descricao: 'Buscar' },
    ],
  },
  'unicamp': {
    editais: [
      { titulo: 'UNICAMP - Site Oficial', url: 'https://www.comvest.unicamp.br/', descricao: 'COMVEST' },
    ],
    provas: [
      { titulo: 'Provas Anteriores UNICAMP', url: 'https://www.comvest.unicamp.br/vestibulares-anteriores/', descricao: 'Download' },
    ],
  },
  'vestibular-medicina': {
    editais: [
      { titulo: 'Vestibulares Medicina', url: 'https://www.google.com/search?q=vestibular+medicina', descricao: 'Buscar por universidade' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.google.com/search?q=provas+vestibular+medicina', descricao: 'Buscar' },
    ],
  },
  // CARREIRAS LEGISLATIVAS
  'consultor-legislativo-camara': {
    editais: [
      { titulo: 'Câmara - Site Oficial', url: 'https://www2.camara.leg.br/a-camara/estruturaadm/diretorias/diretoria-de-recursos-humanos/concurso-publico', descricao: 'Portal da Câmara' },
      { titulo: 'Editais', url: 'https://www.pciconcursos.com.br/concursos/camara-deputados/', descricao: 'PCI Concursos' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/camara-deputados/', descricao: 'Download' },
    ],
  },
  'consultor-legislativo-senado': {
    editais: [
      { titulo: 'Senado - Site Oficial', url: 'https://www12.senado.leg.br/institucional/concursos', descricao: 'Portal do Senado' },
      { titulo: 'Editais', url: 'https://www.pciconcursos.com.br/concursos/senado/', descricao: 'PCI Concursos' },
    ],
    provas: [
      { titulo: 'Provas Anteriores', url: 'https://www.pciconcursos.com.br/provas/senado/', descricao: 'Download' },
    ],
  },
  'analista-legislativo-camara': {
    editais: [
      { titulo: 'Câmara dos Deputados', url: 'https://www2.camara.leg.br/a-camara/estruturaadm/diretorias/diretoria-de-recursos-humanos/concurso-publico', descricao: 'Site oficial' },
      { titulo: 'Editais', url: 'https://www.pciconcursos.com.br/concursos/camara-deputados/', descricao: 'PCI' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/camara-deputados/', descricao: 'Download' },
    ],
  },
  'analista-legislativo-senado': {
    editais: [
      { titulo: 'Senado Federal', url: 'https://www12.senado.leg.br/institucional/concursos', descricao: 'Site oficial' },
      { titulo: 'Editais', url: 'https://www.pciconcursos.com.br/concursos/senado/', descricao: 'PCI' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/senado/', descricao: 'Download' },
    ],
  },
  'tecnico-legislativo-camara': {
    editais: [
      { titulo: 'Câmara - Técnico', url: 'https://www2.camara.leg.br/a-camara/estruturaadm/diretorias/diretoria-de-recursos-humanos/concurso-publico', descricao: 'Site oficial' },
      { titulo: 'Editais', url: 'https://www.pciconcursos.com.br/concursos/camara-deputados/', descricao: 'PCI' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/camara-deputados/', descricao: 'Download' },
    ],
  },
  'tecnico-legislativo-senado': {
    editais: [
      { titulo: 'Senado - Técnico', url: 'https://www12.senado.leg.br/institucional/concursos', descricao: 'Site oficial' },
      { titulo: 'Editais', url: 'https://www.pciconcursos.com.br/concursos/senado/', descricao: 'PCI' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/senado/', descricao: 'Download' },
    ],
  },
  'assembleia-legislativa': {
    editais: [
      { titulo: 'Assembleias Estaduais', url: 'https://www.pciconcursos.com.br/concursos/assembleia-legislativa/', descricao: 'Por estado' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'camara-municipal': {
    editais: [
      { titulo: 'Câmaras Municipais', url: 'https://www.pciconcursos.com.br/concursos/camara-municipal/', descricao: 'Por município' },
    ],
    provas: [
      { titulo: 'Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  // BANCO DE QUESTÕES
  'questoes-cebraspe': {
    editais: [
      { titulo: 'QConcursos - CEBRASPE', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/cebraspe', descricao: 'Banco completo' },
      { titulo: 'TEC Concursos', url: 'https://www.tecconcursos.com.br/questoes/cadernos', descricao: 'Questões comentadas' },
    ],
    provas: [
      { titulo: 'Provas CEBRASPE', url: 'https://www.pciconcursos.com.br/provas/cebraspe/', descricao: 'Download' },
    ],
  },
  'questoes-fcc': {
    editais: [
      { titulo: 'QConcursos - FCC', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/fcc', descricao: 'Banco completo' },
    ],
    provas: [
      { titulo: 'Provas FCC', url: 'https://www.pciconcursos.com.br/provas/fcc/', descricao: 'Download' },
    ],
  },
  'questoes-fgv': {
    editais: [
      { titulo: 'QConcursos - FGV', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/fgv', descricao: 'Banco completo' },
    ],
    provas: [
      { titulo: 'Provas FGV', url: 'https://www.pciconcursos.com.br/provas/fgv/', descricao: 'Download' },
    ],
  },
  'questoes-vunesp': {
    editais: [
      { titulo: 'QConcursos - VUNESP', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/vunesp', descricao: 'Banco completo' },
    ],
    provas: [
      { titulo: 'Provas VUNESP', url: 'https://www.pciconcursos.com.br/provas/vunesp/', descricao: 'Download' },
    ],
  },
  'questoes-cesgranrio': {
    editais: [
      { titulo: 'QConcursos - CESGRANRIO', url: 'https://www.qconcursos.com/questoes-de-concursos/bancas/cesgranrio', descricao: 'Banco completo' },
    ],
    provas: [
      { titulo: 'Provas CESGRANRIO', url: 'https://www.pciconcursos.com.br/provas/cesgranrio/', descricao: 'Download' },
    ],
  },
  'simulados-gerais': {
    editais: [
      { titulo: 'PCI Simulados', url: 'https://www.pciconcursos.com.br/simulados/', descricao: 'Gratuito' },
      { titulo: 'QConcursos', url: 'https://www.qconcursos.com/', descricao: 'Plataforma completa' },
    ],
    provas: [
      { titulo: 'Provas por Área', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download' },
    ],
  },
  'provas-anteriores': {
    editais: [
      { titulo: 'PCI Concursos - Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Maior acervo gratuito' },
      { titulo: 'Concursos Abertos', url: 'https://www.pciconcursos.com.br/concursos/', descricao: 'Editais atuais' },
    ],
    provas: [
      { titulo: 'Download Provas', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Gratuito' },
      { titulo: 'Buscar por Órgão', url: 'https://www.google.com/search?q=provas+anteriores+concurso', descricao: 'Google' },
    ],
  },
};

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

export default function BibliotecaConcurseiro() {
  const [tela, setTela] = useState('home');
  const [carreiraAtual, setCarreiraAtual] = useState(null);
  const [cargoAtual, setCargoAtual] = useState(null);
  const [materiaAtual, setMateriaAtual] = useState(null);
  const [pixCopiado, setPixCopiado] = useState(false);

  const chavePix = '31996452964';

  const copiarPix = () => {
    navigator.clipboard.writeText(chavePix).then(() => {
      setPixCopiado(true);
      setTimeout(() => setPixCopiado(false), 3000);
    }).catch(() => {
      // Fallback para navegadores mais antigos
      const textarea = document.createElement('textarea');
      textarea.value = chavePix;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setPixCopiado(true);
      setTimeout(() => setPixCopiado(false), 3000);
    });
  };

  // Função para obter conteúdo da matéria com fallback
  const getConteudoMateria = (materiaId) => {
    return conteudoMaterias[materiaId] || {
      apostilas: [{ titulo: 'Buscar materiais no YouTube', url: 'https://www.youtube.com/results?search_query=apostila+' + materiaId + '+concurso+pdf', descricao: 'Materiais gratuitos' }],
      videoaulas: [{ titulo: 'Buscar videoaulas', url: 'https://www.youtube.com/results?search_query=' + materiaId + '+concurso+curso+completo', descricao: 'Playlists no YouTube' }],
      questoes: [{ titulo: 'Simulados Gratuitos', url: 'https://www.simulado.profdaviconcursos.com.br/', descricao: 'Questões sem cadastro' }],
      provas: [{ titulo: 'Provas anteriores', url: 'https://www.pciconcursos.com.br/provas/', descricao: 'Download gratuito' }],
    };
  };

  // Navegação
  const irParaCargos = (carreira) => {
    setCarreiraAtual(carreira);
    setTela('cargos');
  };

  const irParaMaterias = (cargo) => {
    setCargoAtual(cargo);
    setTela('materias');
  };

  const irParaConteudo = (materia) => {
    setMateriaAtual(materia);
    setTela('conteudo');
  };

  const voltar = () => {
    if (tela === 'conteudo') {
      setTela('materias');
      setMateriaAtual(null);
    } else if (tela === 'materias') {
      setTela('cargos');
      setCargoAtual(null);
    } else if (tela === 'cargos') {
      setTela('home');
      setCarreiraAtual(null);
    }
  };

  // Componente do Módulo PIX - Versão Chamativa
  const ModuloPix = ({ compacto = false }) => (
    <div className={`bg-gradient-to-br from-amber-100 via-yellow-100 to-orange-100 rounded-2xl shadow-xl overflow-hidden border border-amber-200 ${compacto ? '' : ''}`}>
      {/* Imagem de Capa */}
      {!compacto && (
        <div className="h-40 relative overflow-hidden">
          <img 
            src="http://aurorasilva.site/wp-content/uploads/2025/12/Livros-Cristaos-_5_.webp" 
            alt="Apoie o Projeto"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-200/90 to-transparent" />
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <h3 className="text-2xl font-black text-amber-900 drop-shadow-lg">
              ðŸ™ Apoie este Projeto
            </h3>
          </div>
        </div>
      )}
      
      {/* Conteúdo */}
      <div className={`${compacto ? 'p-4' : 'p-6'} text-center`}>
        {compacto && (
          <h3 className="text-lg font-black text-amber-800 mb-2">
            ðŸ™ Apoie este Projeto
          </h3>
        )}
        
        {!compacto && (
          <p className="text-amber-800 font-medium mb-5">
            Se este material está te ajudando, considere fazer uma contribuição voluntária 
            para manter este projeto no ar e alcançar mais pessoas.
          </p>
        )}
        
        {/* Caixa do PIX */}
        <div className="bg-white rounded-xl p-5 shadow-lg border border-amber-200">
          <p className="font-bold text-amber-700 mb-4 text-base flex items-center justify-center gap-2">
            <span className="text-xl">ðŸ’°</span> 
            Chave Pix (Telefone):
          </p>
          
          {/* Botão de Copiar PIX */}
          <button
            onClick={copiarPix}
            className={`w-full flex items-center justify-center gap-3 p-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 ${
              pixCopiado 
                ? 'bg-green-500 text-white shadow-lg shadow-green-200' 
                : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-lg shadow-gray-300 hover:from-gray-700 hover:to-gray-800'
            }`}
          >
            <span className="font-mono text-xl tracking-wider">{chavePix}</span>
            {pixCopiado ? (
              <span className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-sm">
                <Check className="w-4 h-4" />
                Copiado!
              </span>
            ) : (
              <span className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-sm">
                <Copy className="w-4 h-4" />
                Copiar
              </span>
            )}
          </button>
          
          {/* Recebedor */}
          <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-xs text-amber-600 font-medium">Recebedor:</p>
            <p className="font-bold text-amber-900">Washyngton Aparecido Silva Nazare</p>
          </div>
          
          {/* Sugestão de Valores */}
          {!compacto && (
            <>
              <p className="text-sm text-gray-600 font-semibold mt-5 mb-3">
                ðŸ’¡ Sugestão de valores:
              </p>
              <div className="flex justify-center gap-3">
                <span className="bg-gradient-to-br from-green-400 to-green-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md">R$ 10</span>
                <span className="bg-gradient-to-br from-blue-400 to-blue-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md">R$ 15</span>
                <span className="bg-gradient-to-br from-purple-400 to-purple-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md">R$ 20</span>
              </div>
            </>
          )}
        </div>
        
        {/* Mensagem Final */}
        {!compacto && (
          <p className="mt-5 text-lg font-black text-amber-800 flex items-center justify-center gap-2">
            <span>âœ¨</span>
            Que Deus te Abençoe Grandemente!
            <span>ðŸ™</span>
          </p>
        )}
      </div>
    </div>
  );

  // Componente do Aviso Legal
  const AvisoLegal = () => (
    <div className="bg-gray-200 rounded-lg p-4 text-center">
      <p className="text-xs text-gray-600 leading-relaxed">
        <strong>Aviso Importante:</strong> Reunimos os melhores conteúdos gratuitos disponíveis na internet, organizados por matéria. 
        Todos os materiais pertencem aos seus respectivos autores e estão disponíveis publicamente. 
        Este site atua apenas como curador de conteúdo, organizando e direcionando para materiais gratuitos já existentes. 
        Nenhum material é hospedado neste site.
      </p>
    </div>
  );

  // =====================================================
  // TELA HOME
  // =====================================================
  if (tela === 'home') {
    return (
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-600 text-white py-8 px-4 text-center">
          {/* Logo do Projeto */}
          <div className="mb-3">
            <img 
              src="https://via.placeholder.com/60x60/ffffff/1e3a8a?text=LOGO" 
              alt="Logo Biblioteca do Concurseiro"
              className="w-14 h-14 mx-auto rounded-lg shadow-lg"
            />
          </div>
          
          <h1 className="text-3xl font-black mb-2">ðŸ“š Biblioteca do Concurseiro</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Seu acervo completo de materiais gratuitos organizados por carreira. 
            Conquiste sua aprovação com conteúdo de qualidade!
          </p>
        </div>

        {/* Bloco Créditos do Desenvolvedor */}
        <div className="bg-gradient-to-r from-slate-100 to-gray-100 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 py-3">
            <div className="flex items-center justify-center gap-3">
              <img 
                src="https://ui-avatars.com/api/?name=WS&background=1e3a8a&color=fff&bold=true&size=40" 
                alt="Washyngton Silva"
                className="w-10 h-10 rounded-full shadow-md"
              />
              <div className="text-left">
                <p className="text-xs text-gray-500 font-medium">Projeto desenvolvido por</p>
                <p className="text-base font-bold text-gray-800">Washyngton Silva</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cards de Carreiras */}
        <div className="max-w-6xl mx-auto p-4 md:p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Escolha sua carreira:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Carreiras Policiais */}
            <button
              onClick={() => irParaCargos(carreirasData.policiais)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-blue-900 to-blue-600 relative">
                <img 
                  src={carreirasData.policiais.imagem}
                  alt="Carreiras Policiais"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Shield className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras Policiais</h3>
                <p className="text-sm text-gray-500">PF, PRF, PC, PM, Perito, Delegado</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    6 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </button>

            {/* Carreiras Militares */}
            <button
              onClick={() => irParaCargos(carreirasData.militares)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-green-800 to-green-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.militares.imagem}
                  alt="Carreiras Militares"
                  className="w-24 h-24 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Target className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras Militares</h3>
                <p className="text-sm text-gray-500">Exército, Marinha, Aeronáutica</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                    6 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </button>

            {/* Carreiras Fiscais */}
            <button
              onClick={() => irParaCargos(carreirasData.fiscais)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-amber-700 to-amber-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.fiscais.imagem}
                  alt="Carreiras Fiscais"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Calculator className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras Fiscais</h3>
                <p className="text-sm text-gray-500">Receita Federal, SEFAZ, ISS</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">
                    6 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </button>

            {/* Carreiras Bancárias */}
            <button
              onClick={() => irParaCargos(carreirasData.bancarias)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-sky-700 to-sky-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.bancarias.imagem}
                  alt="Carreiras Bancárias"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Building className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras Bancárias</h3>
                <p className="text-sm text-gray-500">BB, Caixa, BNDES, Banco Central</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded-full font-medium">
                    6 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-sky-600" />
                </div>
              </div>
            </button>

            {/* Carreiras Jurídicas */}
            <button
              onClick={() => irParaCargos(carreirasData.juridicas)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-orange-800 to-orange-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.juridicas.imagem}
                  alt="Carreiras Jurídicas"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Scale className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras Jurídicas</h3>
                <p className="text-sm text-gray-500">Magistratura, MP, Defensoria, Tribunais</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                    6 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-orange-600" />
                </div>
              </div>
            </button>

            {/* Carreiras Administrativas */}
            <button
              onClick={() => irParaCargos(carreirasData.administrativas)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-amber-800 to-amber-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.administrativas.imagem}
                  alt="Carreiras Administrativas"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <FileText className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras Administrativas</h3>
                <p className="text-sm text-gray-500">TRE, TRF, INSS, IBGE, Correios, TCU, CGU</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">
                    12 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </button>

            {/* Carreiras de Educação */}
            <button
              onClick={() => irParaCargos(carreirasData.educacao)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-green-800 to-green-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.educacao.imagem}
                  alt="Carreiras de Educação"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <BookOpen className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras de Educação</h3>
                <p className="text-sm text-gray-500">Professor, Pedagogo, Coordenador, Técnico</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                    7 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </button>

            {/* Carreiras de Saúde */}
            <button
              onClick={() => irParaCargos(carreirasData.saude)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-red-800 to-red-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.saude.imagem}
                  alt="Carreiras de Saúde"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Heart className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras de Saúde</h3>
                <p className="text-sm text-gray-500">Enfermagem, SUS, Técnicos de Saúde, ACS</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                    8 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-red-600" />
                </div>
              </div>
            </button>

            {/* Carreiras de Tecnologia */}
            <button
              onClick={() => irParaCargos(carreirasData.tecnologia)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-blue-900 to-blue-600 relative flex items-center justify-center">
                <img 
                  src={carreirasData.tecnologia.imagem}
                  alt="Carreiras de Tecnologia"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Globe className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras de Tecnologia</h3>
                <p className="text-sm text-gray-500">Analista TI, Desenvolvedor, Segurança, Redes</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    8 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </button>

            {/* Segurança Pública */}
            <button
              onClick={() => irParaCargos(carreirasData.segurancaPublica)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-red-900 to-red-600 relative flex items-center justify-center">
                <img 
                  src={carreirasData.segurancaPublica.imagem}
                  alt="Segurança Pública"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Shield className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Segurança Pública</h3>
                <p className="text-sm text-gray-500">Bombeiro, Guarda Municipal, Agente de Trânsito</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                    6 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-red-600" />
                </div>
              </div>
            </button>

            {/* Matérias Fundamentais */}
            <button
              onClick={() => irParaCargos(carreirasData.fundamentais)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-teal-800 to-teal-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.fundamentais.imagem}
                  alt="Matérias Fundamentais"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <BookOpen className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Matérias Fundamentais</h3>
                <p className="text-sm text-gray-500">Português, Matemática, Informática, Raciocínio</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded-full font-medium">
                    7 módulos básicos
                  </span>
                  <ChevronRight className="w-5 h-5 text-teal-600" />
                </div>
              </div>
            </button>

            {/* Carreiras em Engenharia */}
            <button
              onClick={() => irParaCargos(carreirasData.engenharia)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-orange-700 to-orange-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.engenharia.imagem}
                  alt="Carreiras em Engenharia"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Building className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras em Engenharia</h3>
                <p className="text-sm text-gray-500">Civil, Elétrico, Mecânico, Ambiental, Arquiteto</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                    7 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-orange-600" />
                </div>
              </div>
            </button>

            {/* Correios e Logística */}
            <button
              onClick={() => irParaCargos(carreirasData.correios)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-blue-900 to-blue-500 relative flex items-center justify-center">
                <img 
                  src={carreirasData.correios.imagem}
                  alt="Correios e Logística"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Globe className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Correios e Logística</h3>
                <p className="text-sm text-gray-500">Carteiro, Atendente, Operador, Analista</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    6 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </button>

            {/* Controle e Fiscalização */}
            <button
              onClick={() => irParaCargos(carreirasData.controle)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-amber-900 to-amber-600 relative flex items-center justify-center">
                <img 
                  src={carreirasData.controle.imagem}
                  alt="Controle e Fiscalização"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Shield className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Controle e Fiscalização</h3>
                <p className="text-sm text-gray-500">TCU, TCE, CGU, Controlador, Auditor</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">
                    7 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </button>

            {/* ENEM e Vestibulares */}
            <button
              onClick={() => irParaCargos(carreirasData.enem)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-purple-900 to-purple-600 relative flex items-center justify-center">
                <img 
                  src={carreirasData.enem.imagem}
                  alt="ENEM e Vestibulares"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <BookOpen className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">ENEM e Vestibulares</h3>
                <p className="text-sm text-gray-500">ENEM, FUVEST, UNICAMP, Federais, Medicina</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
                    5 preparações
                  </span>
                  <ChevronRight className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </button>

            {/* Carreiras Legislativas */}
            <button
              onClick={() => irParaCargos(carreirasData.legislativo)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-emerald-900 to-emerald-600 relative flex items-center justify-center">
                <img 
                  src={carreirasData.legislativo.imagem}
                  alt="Carreiras Legislativas"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <FileText className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Carreiras Legislativas</h3>
                <p className="text-sm text-gray-500">Câmara, Senado, Assembleias, Câmaras Municipais</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">
                    8 cargos disponíveis
                  </span>
                  <ChevronRight className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
            </button>

            {/* Banco de Questões */}
            <button
              onClick={() => irParaCargos(carreirasData.questoes)}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="h-40 bg-gradient-to-br from-violet-900 to-violet-600 relative flex items-center justify-center">
                <img 
                  src={carreirasData.questoes.imagem}
                  alt="Banco de Questões"
                  className="w-20 h-20 object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Target className="absolute bottom-3 left-3 w-8 h-8 text-white" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">Banco de Questões</h3>
                <p className="text-sm text-gray-500">Simulados, questões e provas por banca</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded-full font-medium">
                    7 categorias
                  </span>
                  <ChevronRight className="w-5 h-5 text-violet-600" />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Módulo PIX */}
        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-6">
          <ModuloPix />
        </div>

        {/* Aviso Legal */}
        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-8">
          <AvisoLegal />
        </div>
      </div>
    );
  }

  // =====================================================
  // TELA CARGOS
  // =====================================================
  if (tela === 'cargos') {
    return (
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div 
          className="text-white py-6 px-4"
          style={{ background: `linear-gradient(135deg, ${carreiraAtual.cor} 0%, ${carreiraAtual.corSecundaria} 100%)` }}
        >
          <div className="max-w-4xl mx-auto">
            <button
              onClick={voltar}
              className="flex items-center gap-2 text-white/80 hover:text-white mb-3 text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar
            </button>
            <h1 className="text-2xl font-bold">{carreiraAtual.nome}</h1>
            <p className="text-white/80 text-sm">{carreiraAtual.descricao}</p>
          </div>
        </div>

        {/* Lista de Cargos */}
        <div className="max-w-4xl mx-auto p-4 md:p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Selecione o cargo:</h2>
          
          <div className="space-y-3">
            {carreiraAtual.cargos.map((cargo) => (
              <button
                key={cargo.id}
                onClick={() => irParaMaterias(cargo)}
                className="w-full bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all text-left group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 group-hover:text-blue-700">{cargo.nome}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                        ðŸ’° {cargo.salario}
                      </span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        ðŸ“š {cargo.escolaridade}
                      </span>
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                        ðŸ“ {cargo.banca}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      {cargo.materias.length} matérias para estudar
                    </p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Módulo PIX */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 pb-6">
          <ModuloPix compacto />
        </div>

        {/* Aviso Legal */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 pb-8">
          <AvisoLegal />
        </div>
      </div>
    );
  }

  // =====================================================
  // TELA MATÍ‰RIAS
  // =====================================================
  if (tela === 'materias') {
    const editaisDoCargoData = editaisProvas[cargoAtual.id] || { editais: [], provas: [] };
    
    return (
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div 
          className="text-white py-6 px-4"
          style={{ background: `linear-gradient(135deg, ${carreiraAtual.cor} 0%, ${carreiraAtual.corSecundaria} 100%)` }}
        >
          <div className="max-w-4xl mx-auto">
            <button
              onClick={voltar}
              className="flex items-center gap-2 text-white/80 hover:text-white mb-3 text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar aos cargos
            </button>
            <h1 className="text-xl font-bold">{cargoAtual.nome}</h1>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">ðŸ’° {cargoAtual.salario}</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">ðŸ“ Banca: {cargoAtual.banca}</span>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4 md:p-6">
          {/* Editais e Provas do Cargo */}
          <div className="bg-white rounded-xl p-4 shadow-md mb-6">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Editais e Provas Anteriores
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {editaisDoCargoData.editais.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-blue-800 truncate">{item.titulo}</p>
                    <p className="text-xs text-blue-600">{item.descricao}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-blue-400 flex-shrink-0" />
                </a>
              ))}
              {editaisDoCargoData.provas.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <ClipboardList className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-green-800 truncate">{item.titulo}</p>
                    <p className="text-xs text-green-600">{item.descricao}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-green-400 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Lista de Matérias */}
          <h2 className="text-lg font-bold text-gray-800 mb-4">Matérias para estudar:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {cargoAtual.materias.map((materia) => {
              const Icon = materia.icon;
              return (
                <button
                  key={materia.id}
                  onClick={() => irParaConteudo(materia)}
                  className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-800 group-hover:text-blue-700">{materia.nome}</h3>
                      <p className="text-xs text-gray-500">Apostilas, vídeos e questões</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 flex-shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Módulo PIX */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 pb-6">
          <ModuloPix compacto />
        </div>

        {/* Aviso Legal */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 pb-8">
          <AvisoLegal />
        </div>
      </div>
    );
  }

  // =====================================================
  // TELA CONTEÍšDO DA MATÍ‰RIA
  // =====================================================
  if (tela === 'conteudo') {
    const conteudo = getConteudoMateria(materiaAtual.id);
    const Icon = materiaAtual.icon;

    return (
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div 
          className="text-white py-6 px-4"
          style={{ background: `linear-gradient(135deg, ${carreiraAtual.cor} 0%, ${carreiraAtual.corSecundaria} 100%)` }}
        >
          <div className="max-w-4xl mx-auto">
            <button
              onClick={voltar}
              className="flex items-center gap-2 text-white/80 hover:text-white mb-3 text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar Í s matérias
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{materiaAtual.nome}</h1>
                <p className="text-white/80 text-sm">{cargoAtual.nome}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
          {/* Apostilas */}
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-red-500" />
              ðŸ“š Apostilas e PDFs
            </h3>
            <div className="space-y-2">
              {conteudo.apostilas.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <FileText className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{item.titulo}</p>
                    <p className="text-xs text-red-600">{item.descricao}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-red-400 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Videoaulas */}
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Video className="w-5 h-5 text-purple-500" />
              ðŸŽ¬ Videoaulas Gratuitas
            </h3>
            <div className="space-y-2">
              {conteudo.videoaulas.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  <Video className="w-5 h-5 text-purple-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{item.titulo}</p>
                    <p className="text-xs text-purple-600">{item.descricao}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-purple-400 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Questões */}
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-green-500" />
              âœï¸ Questões e Simulados
            </h3>
            <div className="space-y-2">
              {conteudo.questoes.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <ClipboardList className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{item.titulo}</p>
                    <p className="text-xs text-green-600">{item.descricao}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-green-400 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Provas Anteriores */}
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              ðŸ“ Provas Anteriores
            </h3>
            <div className="space-y-2">
              {conteudo.provas.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
                >
                  <Award className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{item.titulo}</p>
                    <p className="text-xs text-amber-600">{item.descricao}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-amber-400 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Módulo PIX */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 pb-6">
          <ModuloPix compacto />
        </div>

        {/* Aviso Legal */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 pb-8">
          <AvisoLegal />
        </div>
      </div>
    );
  }

  return null;
}

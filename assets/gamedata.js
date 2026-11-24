/**
 * A Vida Lá Fora — Game Data
 * NPCs, Diálogos, Pistas, Casos e Narrativa
 */

const GAME_DATA = {

    // ==================== PERSONAGENS ====================
    npcs: {
        lucas: {
            id: 'lucas',
            name: 'Lucas',
            age: 17,
            description: 'Reservado e observador. Sempre carrega um livro.',
            color: '#4a90d9',
            colorDark: '#2c5f8f',
            initial: 'L',
            defaultTrust: 25,
            suspicious: false,
            schedule: {
                morning: { location: 'biblioteca', x: -30, z: 20 },
                afternoon: { location: 'corredor_instituto', x: 10, z: -5 },
                sunset: { location: 'praca', x: 0, z: 0 },
                night: { location: 'casa_lucas', x: 40, z: 30 }
            },
            dialogues: {
                greeting: {
                    id: 'lucas_greeting',
                    text: 'Ei... você é nova aqui? Eu sou Lucas.',
                    next: 'lucas_case_intro'
                },
                lucas_case_intro: {
                    id: 'lucas_case_intro',
                    text: 'Ouvi dizer que a mochila da Camila sumiu ontem. Estranho, né? Ela deixou no corredor por tipo... 5 minutos.',
                    choices: [
                        { text: 'Que mochila? Me conta mais.', next: 'lucas_details', trustChange: 5, clue: null },
                        { text: 'Sim, ouvi falar também.', next: 'lucas_vague', trustChange: 0, clue: null },
                        { text: 'Interessante... você estava lá?', next: 'lucas_was_there', trustChange: 5, clue: null }
                    ]
                },
                lucas_details: {
                    id: 'lucas_details',
                    text: 'Era uma mochila vermelha. Ela deixou no corredor por volta das 9h. Quando voltou, tinha sumido. Eu estava por lá, mas... juro que não vi nada.',
                    unlockClue: 'lucas_no_corridor',
                    choices: [
                        { text: 'O que você estava fazendo no corredor?', next: 'lucas_excuse', trustChange: -5, clue: null },
                        { text: 'Tem mais alguém que você viu por lá?', next: 'lucas_others', trustChange: 10, clue: 'lucas_saw_jaleco' }
                    ]
                },
                lucas_vague: {
                    id: 'lucas_vague',
                    text: 'É, todo mundo está falando. Espero que encontrem logo.',
                    choices: [
                        { text: 'Você sabe mais alguma coisa?', next: 'lucas_details', trustChange: 0, clue: null },
                        { text: 'Tudo bem, tchau.', next: null, trustChange: 0, clue: null }
                    ]
                },
                lucas_was_there: {
                    id: 'lucas_was_there',
                    text: 'Eu... sim. Estava passando pelo corredor. Mas não fiz nada, tá? Só estava indo para a biblioteca.',
                    unlockClue: 'lucas_was_there_clue',
                    choices: [
                        { text: 'Que horas eram?', next: 'lucas_time', trustChange: 5, clue: 'lucas_time_clue' },
                        { text: 'Tudo bem, acredito em você.', next: 'lucas_relief', trustChange: 10, clue: null }
                    ]
                },
                lucas_time: {
                    id: 'lucas_time',
                    text: 'Era... por volta das 9h, 9h10. Por que você pergunta?',
                    unlockClue: 'lucas_time_9h',
                    choices: [
                        { text: 'Só curiosidade.', next: null, trustChange: 0, clue: null },
                        { text: 'E você viu alguém mais?', next: 'lucas_others', trustChange: 5, clue: null }
                    ]
                },
                lucas_others: {
                    id: 'lucas_others',
                    text: 'Hmm... acho que vi alguém passando com um jaleco branco. Mas estava de costas, não vi o rosto.',
                    unlockClue: 'jaleco_branco',
                    choices: [
                        { text: 'Homem ou mulher?', next: 'lucas_jaleco_detail', trustChange: 5, clue: null },
                        { text: 'Obrigada, isso ajuda muito!', next: null, trustChange: 10, clue: null }
                    ]
                },
                lucas_jaleco_detail: {
                    id: 'lucas_jaleco_detail',
                    text: 'Não sei... estava de longe. Parecia alto. Mas não posso ter certeza.',
                    unlockClue: 'jaleco_alto',
                    choices: [
                        { text: 'Obrigada, Lucas.', next: null, trustChange: 5, clue: null }
                    ]
                },
                lucas_excuse: {
                    id: 'lucas_excuse',
                    text: 'Eu... estava indo pegar um livro na biblioteca! É um caminho normal.',
                    choices: [
                        { text: 'Tudo bem, desculpe a pergunta.', next: null, trustChange: -5, clue: null },
                        { text: 'Ok, entendo.', next: null, trustChange: 0, clue: null }
                    ]
                },
                lucas_relief: {
                    id: 'lucas_relief',
                    text: 'Ufa. Obrigado. É que todo mundo está me olhando torto desde que a mochila sumiu.',
                    choices: [
                        { text: 'Se quiser conversar, pode falar comigo.', next: null, trustChange: 15, clue: null }
                    ]
                },
                // Desbloqueado com alta confiança
                lucas_secret: {
                    id: 'lucas_secret',
                    requireTrust: 60,
                    text: 'Posso te contar uma coisa? Eu... peguei algo do chão. Era uma caneta. Da Camila. Guardei pra devolver, mas aí sumiu a mochila e fiquei com medo de parecer suspeito.',
                    unlockClue: 'caneta_camila',
                    choices: [
                        { text: 'Você precisa contar isso para alguém oficial.', next: null, trustChange: -10, clue: null },
                        { text: 'Entendo. Você ainda tem a caneta?', next: 'lucas_caneta', trustChange: 10, clue: null }
                    ]
                },
                lucas_caneta: {
                    id: 'lucas_caneta',
                    text: 'Sim... aqui está. Tem algo escrito nela. Parece um número de sala. "Sala 204".',
                    unlockClue: 'sala_204',
                    giveItem: 'caneta_camila',
                    choices: [
                        { text: 'Sala 204... vou investigar.', next: null, trustChange: 15, clue: null }
                    ]
                }
            }
        },

        marina: {
            id: 'marina',
            name: 'Marina',
            age: 17,
            description: 'Observadora e comunicativa. Sabe de quase tudo que acontece.',
            color: '#e91e8c',
            colorDark: '#a0125f',
            initial: 'M',
            defaultTrust: 40,
            suspicious: false,
            schedule: {
                morning: { location: 'cafeteria', x: -20, z: -25 },
                afternoon: { location: 'praca', x: 5, z: 5 },
                sunset: { location: 'cafeteria', x: -20, z: -25 },
                night: { location: 'casa_marina', x: -40, z: 40 }
            },
            dialogues: {
                greeting: {
                    id: 'marina_greeting',
                    text: 'Oi! Você é nova, né? Bem-vinda! Eu sou a Marina. Sempre fico aqui na Aurora.',
                    next: 'marina_case'
                },
                marina_case: {
                    id: 'marina_case',
                    text: 'Nossa! Você sabe da mochila da Camila? Desapareceu ontem! Eu vi ela deixar lá por volta das 9h antes da primeira aula.',
                    choices: [
                        { text: 'Você viu quem pegou?', next: 'marina_saw', trustChange: 5, clue: null },
                        { text: 'A que horas exatamente?', next: 'marina_time', trustChange: 5, clue: 'marina_9h' },
                        { text: 'Obrigada pela informação.', next: null, trustChange: 0, clue: null }
                    ]
                },
                marina_saw: {
                    id: 'marina_saw',
                    text: 'Não vi quem pegou... mas havia uma pessoa de jaleco branco passando naquele momento. Lembro porque pensei "nossa, que jaleco grande".',
                    unlockClue: 'jaleco_passando',
                    choices: [
                        { text: 'Jaleco? Tinha professor por lá?', next: 'marina_professor', trustChange: 10, clue: null },
                        { text: 'Você se lembra de mais algum detalhe?', next: 'marina_detail', trustChange: 5, clue: null }
                    ]
                },
                marina_time: {
                    id: 'marina_time',
                    text: 'Era 9h em ponto! Eu sei porque olhei o celular logo antes. Minha mãe tinha mandado mensagem.',
                    unlockClue: 'horario_exato_9h',
                    choices: [
                        { text: 'E você ficou ali por quanto tempo?', next: 'marina_duration', trustChange: 5, clue: null }
                    ]
                },
                marina_professor: {
                    id: 'marina_professor',
                    text: 'Hm... tinha sim. A Professora Helena passou por lá às 9h05. Ela parecia apressada.',
                    unlockClue: 'helena_corredor_9h05',
                    choices: [
                        { text: 'A Professora Helena? Isso é importante!', next: null, trustChange: 10, clue: null },
                        { text: 'Ela estava apressada para onde?', next: 'marina_helena_dest', trustChange: 10, clue: null }
                    ]
                },
                marina_helena_dest: {
                    id: 'marina_helena_dest',
                    text: 'Não sei... ela virou no corredor do segundo andar. Tem a Sala 204 por lá.',
                    unlockClue: 'helena_segundo_andar',
                    choices: [
                        { text: 'Sala 204... obrigada, Marina!', next: null, trustChange: 15, clue: null }
                    ]
                },
                marina_detail: {
                    id: 'marina_detail',
                    text: 'Tinha algo na mão... uma pasta ou algo assim. Passei rápido, não vi direito.',
                    unlockClue: 'jaleco_pasta',
                    choices: [
                        { text: 'Obrigada, isso ajuda muito!', next: null, trustChange: 10, clue: null }
                    ]
                },
                marina_duration: {
                    id: 'marina_duration',
                    text: 'Fiquei uns 5 minutos. Depois fui para a aula. Quando a Camila voltou para pegar a mochila, já estava sumida.',
                    choices: [
                        { text: 'Então aconteceu entre 9h e 9h10.', next: null, trustChange: 5, clue: 'janela_temporal' }
                    ]
                }
            }
        },

        helena: {
            id: 'helena',
            name: 'Prof. Helena',
            age: 42,
            description: 'Professora formal e reservada. Sempre parece com pressa.',
            color: '#607d8b',
            colorDark: '#37474f',
            initial: 'H',
            defaultTrust: 20,
            suspicious: true,
            schedule: {
                morning: { location: 'instituto', x: 10, z: -15 },
                afternoon: { location: 'sala_professores', x: 12, z: -20 },
                sunset: { location: 'biblioteca', x: -30, z: 20 },
                night: null
            },
            dialogues: {
                greeting: {
                    id: 'helena_greeting',
                    text: 'Boa tarde. Você precisa de alguma coisa? Estou com muitas coisas para fazer.',
                    next: 'helena_case'
                },
                helena_case: {
                    id: 'helena_case',
                    text: 'A mochila? Não tenho informações sobre isso. O corredor estava cheio naquele horário. Acontece.',
                    choices: [
                        { text: 'A senhora estava no corredor?', next: 'helena_was_there', trustChange: -5, clue: null },
                        { text: 'Poderia ajudar a investigar?', next: 'helena_refuse', trustChange: 0, clue: null },
                        { text: 'Tudo bem, professora.', next: null, trustChange: 5, clue: null }
                    ]
                },
                helena_was_there: {
                    id: 'helena_was_there',
                    text: 'Eu... tinha uma reunião. Passei pelo corredor rapidamente. Não vi nada.',
                    unlockClue: 'helena_reuniao_suspeita',
                    choices: [
                        { text: 'Que tipo de reunião?', next: 'helena_meeting', trustChange: -10, clue: null },
                        { text: 'Entendo, obrigada.', next: null, trustChange: 5, clue: null }
                    ]
                },
                helena_meeting: {
                    id: 'helena_meeting',
                    text: 'Uma reunião pedagógica. Isso não é da sua conta. Preciso que vocês não atrapalhem as aulas com isso.',
                    choices: [
                        { text: 'Desculpe incomodar.', next: null, trustChange: 5, clue: null },
                        { text: 'Mas a reunião foi na Sala 204?', next: 'helena_shocked', trustChange: -15, clue: 'helena_shocked_reaction' }
                    ]
                },
                helena_shocked: {
                    id: 'helena_shocked',
                    text: 'Como você... De onde tirou isso? Preciso ir agora. Por favor, não me atrapalhe mais.',
                    unlockClue: 'helena_nervosa_sala204',
                    choices: [
                        { text: '(Ela ficou nervosa. Algo está errado.)', next: null, trustChange: 0, clue: null }
                    ]
                },
                helena_refuse: {
                    id: 'helena_refuse',
                    text: 'Não é minha função investigar sumiços de mochila. Isso é para a administração.',
                    choices: [
                        { text: 'Claro, entendo.', next: null, trustChange: 5, clue: null }
                    ]
                },
                // Alta confiança (difícil de conseguir)
                helena_truth: {
                    id: 'helena_truth',
                    requireTrust: 70,
                    text: 'Olha... eu estava guardando a mochila. A Camila me pediu. Mas quando fui devolver, tinha algo dentro que não deveria estar lá. Aí entrei em pânico.',
                    unlockClue: 'helena_guardou_mochila',
                    choices: [
                        { text: 'O que tinha dentro?', next: 'helena_inside', trustChange: 10, clue: null }
                    ]
                },
                helena_inside: {
                    id: 'helena_inside',
                    text: 'Um documento. Sobre o projeto da escola. Algo que eu não deveria ter visto. Mas não sou culpada por isso.',
                    unlockClue: 'documento_misterioso',
                    choices: [
                        { text: 'Onde está a mochila agora?', next: 'helena_location', trustChange: 5, clue: null }
                    ]
                },
                helena_location: {
                    id: 'helena_location',
                    text: 'Na Sala 204. Eu devolvi depois. Mas o documento... sumiu.',
                    unlockClue: 'mochila_sala204',
                    choices: [
                        { text: 'Vou verificar lá.', next: null, trustChange: 0, clue: null }
                    ]
                }
            }
        },

        carol: {
            id: 'carol',
            name: 'Carol',
            age: 16,
            description: 'Extrovertida e direta. Fala tudo que pensa e vê.',
            color: '#f5a623',
            colorDark: '#c47d0e',
            initial: 'C',
            defaultTrust: 50,
            suspicious: false,
            schedule: {
                morning: { location: 'praca', x: 5, z: 5 },
                afternoon: { location: 'praca', x: 8, z: -3 },
                sunset: { location: 'cafeteria', x: -22, z: -23 },
                night: { location: 'praca', x: 2, z: 8 }
            },
            dialogues: {
                greeting: {
                    id: 'carol_greeting',
                    text: 'Oi! Você veio perguntar sobre a mochila também? Essa novidade tá em todo lugar!',
                    next: 'carol_case'
                },
                carol_case: {
                    id: 'carol_case',
                    text: 'Eu vi o Lucas pegar alguma coisa do chão perto dos armários! Mas ele guardou logo. Achei estranho.',
                    unlockClue: 'lucas_pegou_algo',
                    choices: [
                        { text: 'O Lucas? Você tem certeza?', next: 'carol_sure', trustChange: 5, clue: null },
                        { text: 'Onde exatamente você viu isso?', next: 'carol_where', trustChange: 5, clue: 'local_armarios' },
                        { text: 'Que horas você viu isso?', next: 'carol_time', trustChange: 5, clue: 'carol_horario' }
                    ]
                },
                carol_sure: {
                    id: 'carol_sure',
                    text: 'Certíssima! Eu conheço o Lucas, a gente estuda junto há anos. Era ele, sim. Cabelo preto, moletom azul.',
                    choices: [
                        { text: 'O que ele pegou?', next: 'carol_what', trustChange: 0, clue: null }
                    ]
                },
                carol_where: {
                    id: 'carol_where',
                    text: 'Perto dos armários da entrada do segundo corredor. Justamente onde a mochila estava.',
                    unlockClue: 'local_especifico',
                    choices: [
                        { text: 'E a mochila ainda estava lá?', next: 'carol_bag', trustChange: 5, clue: null }
                    ]
                },
                carol_time: {
                    id: 'carol_time',
                    text: 'Eram uns 9h05, 9h10. Eu me lembro porque a aula ia começar.',
                    unlockClue: 'carol_9h05',
                    choices: [
                        { text: 'E depois o que aconteceu?', next: 'carol_after', trustChange: 5, clue: null }
                    ]
                },
                carol_what: {
                    id: 'carol_what',
                    text: 'Não vi direito. Parecia pequeno. Uma caneta? Uma chave? Sei lá.',
                    choices: [
                        { text: 'Obrigada, Carol!', next: null, trustChange: 10, clue: null }
                    ]
                },
                carol_bag: {
                    id: 'carol_bag',
                    text: 'A mochila estava lá! Eu vi! Depois quando passamos de novo, tinha sumido. Só que foi tão rápido...',
                    choices: [
                        { text: 'Você é uma ótima testemunha!', next: null, trustChange: 15, clue: 'mochila_vista_carol' }
                    ]
                },
                carol_after: {
                    id: 'carol_after',
                    text: 'Aí toquei o sino e corri para a sala. Quando a Camila voltou, estava gritando que a mochila sumiu.',
                    choices: [
                        { text: 'Muito obrigada, isso ajuda muito!', next: null, trustChange: 10, clue: null }
                    ]
                }
            }
        },

        davi: {
            id: 'davi',
            name: 'Davi',
            age: 18,
            description: 'Desconfiado e calculista. Sempre quer algo em troca.',
            color: '#4caf50',
            colorDark: '#2e7d32',
            initial: 'D',
            defaultTrust: 15,
            suspicious: false,
            schedule: {
                morning: { location: 'centro', x: 30, z: -10 },
                afternoon: { location: 'instituto', x: 15, z: -10 },
                sunset: { location: 'praca', x: -5, z: 8 },
                night: { location: 'centro', x: 28, z: -8 }
            },
            dialogues: {
                greeting: {
                    id: 'davi_greeting',
                    text: 'Oi. O que você quer?',
                    next: 'davi_intro'
                },
                davi_intro: {
                    id: 'davi_intro',
                    text: 'Hmm. Investigando o sumiço? Eu sei de uma coisa... mas nada de graça.',
                    choices: [
                        { text: 'O que você quer?', next: 'davi_request', trustChange: 0, clue: null },
                        { text: 'Isso é uma extorsão?', next: 'davi_offended', trustChange: -15, clue: null },
                        { text: 'Tudo bem, obrigada.', next: null, trustChange: 0, clue: null }
                    ]
                },
                davi_request: {
                    id: 'davi_request',
                    text: 'Tenho uma redação pra entregar amanhã. Não tenho caderno de rascunho. Me arranja um caderno e a gente conversa.',
                    startQuest: 'caderno_davi',
                    choices: [
                        { text: 'Tudo bem, vou ver o que faço.', next: null, trustChange: 5, clue: null },
                        { text: 'Que tipo de informação você tem?', next: 'davi_tease', trustChange: -5, clue: null }
                    ]
                },
                davi_tease: {
                    id: 'davi_tease',
                    text: 'Caderno primeiro, informação depois. Simples assim.',
                    choices: [
                        { text: 'Ok.', next: null, trustChange: 0, clue: null }
                    ]
                },
                davi_offended: {
                    id: 'davi_offended',
                    text: 'Extorsão? É só uma troca. Se não quer, tudo bem.',
                    choices: [
                        { text: 'Desculpe, exagerei.', next: 'davi_intro', trustChange: 5, clue: null },
                        { text: 'Realmente não quero.', next: null, trustChange: -10, clue: null }
                    ]
                },
                // Após quest completada
                davi_after_quest: {
                    id: 'davi_after_quest',
                    requireQuest: 'caderno_davi',
                    text: 'Ótimo! Então... vi uma mochila vermelha no banheiro do 2º andar. Lá pelas 9h30. Isso é relevante?',
                    unlockClue: 'mochila_banheiro_9h30',
                    choices: [
                        { text: 'Muito! Quem estava lá?', next: 'davi_who', trustChange: 10, clue: null },
                        { text: 'Obrigada, Davi.', next: null, trustChange: 5, clue: null }
                    ]
                },
                davi_who: {
                    id: 'davi_who',
                    text: 'Ninguém que eu reconheci. Estava de costas. Mas parecia professor pela postura.',
                    unlockClue: 'professor_banheiro',
                    choices: [
                        { text: 'Homem ou mulher?', next: 'davi_gender', trustChange: 5, clue: null }
                    ]
                },
                davi_gender: {
                    id: 'davi_gender',
                    text: 'Mulher, acho. Cabelo preso. Estava com jaleco.',
                    unlockClue: 'professora_jaleco_banheiro',
                    choices: [
                        { text: 'Isso confirma algumas coisas...', next: null, trustChange: 10, clue: null }
                    ]
                }
            }
        }
    },

    // ==================== PISTAS ====================
    clues: {
        bilhete_dobrado: {
            id: 'bilhete_dobrado',
            name: 'Bilhete Dobrado',
            description: 'Um bilhete amassado encontrado perto da biblioteca. Está rasgado e parcialmente ilegível. Dá para ver: "...sala 2... ...9h..."',
            icon: '📝',
            location: 'biblioteca',
            type: 'physical',
            relatedTo: ['sala_204', 'horario_exato_9h', 'helena_segundo_andar']
        },
        marca_sapato: {
            id: 'marca_sapato',
            name: 'Marca de Sapato',
            description: 'Uma marca de sapato incomum no corredor. Parece ser de um sapato de adulto, não de estudante. O estilo é mais formal.',
            icon: '👣',
            location: 'corredor_instituto',
            type: 'physical',
            relatedTo: ['helena_reuniao_suspeita', 'helena_corredor_9h05']
        },
        mensagem_apagada: {
            id: 'mensagem_apagada',
            name: 'Mensagem Apagada',
            description: 'A tela de um celular deixado na cafeteria mostra uma mensagem parcialmente apagada: "...guarde na 204...". Pertence a alguém.',
            icon: '📱',
            location: 'cafeteria',
            type: 'physical',
            relatedTo: ['sala_204', 'helena_guardou_mochila']
        },
        foto_desfocada: {
            id: 'foto_desfocada',
            name: 'Foto Desfocada',
            description: 'Uma foto impressa e jogada na praça. Mostra o corredor do instituto. Há uma figura de jaleco branco, mas está desfocada demais para identificar.',
            icon: '📷',
            location: 'praca',
            type: 'physical',
            relatedTo: ['jaleco_branco', 'jaleco_passando']
        }
    },

    // ==================== ITENS ====================
    items: {
        caderno: {
            id: 'caderno',
            name: 'Caderno de Rascunho',
            description: 'Um caderno simples. Útil para escrever.',
            icon: '📓',
            usable: true,
            questItem: 'caderno_davi'
        },
        caneta_camila: {
            id: 'caneta_camila',
            name: 'Caneta da Camila',
            description: 'Uma caneta com o nome "Camila" gravado. Tem "Sala 204" rabiscado no lado.',
            icon: '✒️',
            usable: false,
            questItem: null
        }
    },

    // ==================== CASOS ====================
    cases: {
        objeto_desaparecido: {
            id: 'objeto_desaparecido',
            title: 'O Objeto Desaparecido',
            subtitle: 'Uma mochila desaparece. Uma história simples... ou será que não?',
            status: 'active',
            objectives: [
                { id: 'go_to_instituto', text: 'Ir para o Instituto Veleiros', completed: false },
                { id: 'talk_to_3', text: 'Conversar com pelo menos 3 personagens', completed: false, counter: 0, target: 3 },
                { id: 'find_2_clues', text: 'Encontrar 2 pistas físicas', completed: false, counter: 0, target: 2 },
                { id: 'connect_clues', text: 'Conectar pistas no Painel de Investigação', completed: false },
                { id: 'solve', text: 'Resolver o caso', completed: false }
            ],
            solution: {
                culprit: 'helena',
                explanation: 'A Professora Helena estava guardando a mochila a pedido da Camila, mas encontrou um documento sigiloso dentro. Ela entrou em pânico e levou a mochila para a Sala 204. Depois devolveu, mas o documento desapareceu.',
                verdict: 'Caso resolvido: mal-entendido com consequências sérias.'
            },
            requiredClues: ['bilhete_dobrado', 'helena_corredor_9h05', 'sala_204', 'mochila_banheiro_9h30'],
            requiredConnections: [
                ['helena_corredor_9h05', 'sala_204'],
                ['jaleco_branco', 'helena_reuniao_suspeita']
            ]
        }
    },

    // ==================== LOCAIS ====================
    locations: {
        casa: {
            id: 'casa',
            name: 'Casa da Protagonista',
            description: 'Sua casa. Um lugar seguro para descansar, estudar e planejar.',
            icon: '🏠',
            color: '#f5a623'
        },
        instituto: {
            id: 'instituto',
            name: 'Instituto Veleiros',
            description: 'A instituição onde você estuda. Palco principal dos acontecimentos.',
            icon: '🏫',
            color: '#4a90d9'
        },
        cafeteria: {
            id: 'cafeteria',
            name: 'Cafeteria Aurora',
            description: 'Ponto de encontro da cidade. Sempre movimentado.',
            icon: '☕',
            color: '#e07832'
        },
        biblioteca: {
            id: 'biblioteca',
            name: 'Biblioteca',
            description: 'Um lugar silencioso. Lucas costuma vir aqui.',
            icon: '📚',
            color: '#7b5b3a'
        },
        praca: {
            id: 'praca',
            name: 'Praça Central',
            description: 'O coração da cidade. Carol e outros NPCs frequentam.',
            icon: '🌳',
            color: '#4caf50'
        },
        centro: {
            id: 'centro',
            name: 'Centro da Cidade',
            description: 'Área movimentada. Davi costuma circular por aqui.',
            icon: '🏙️',
            color: '#607d8b'
        }
    },

    // ==================== TIMELINE ====================
    timelineEvents: [
        {
            id: 'event_1',
            time: '09:00',
            description: 'Camila deixa sua mochila vermelha no corredor do Instituto',
            type: 'neutral',
            discovered: false
        },
        {
            id: 'event_2',
            time: '09:05',
            description: 'Lucas passa pelo corredor e pega algo do chão (uma caneta)',
            type: 'suspicious',
            discovered: false
        },
        {
            id: 'event_3',
            time: '09:05',
            description: 'Marina vê uma pessoa de jaleco branco no corredor',
            type: 'suspicious',
            discovered: false
        },
        {
            id: 'event_4',
            time: '09:10',
            description: 'Carol vê Lucas perto dos armários',
            type: 'suspicious',
            discovered: false
        },
        {
            id: 'event_5',
            time: '09:10',
            description: 'Prof. Helena pega a mochila para "guardar" (a pedido de Camila)',
            type: 'key',
            discovered: false
        },
        {
            id: 'event_6',
            time: '09:30',
            description: 'Davi vê uma mochila vermelha no banheiro do 2º andar',
            type: 'suspicious',
            discovered: false
        },
        {
            id: 'event_7',
            time: '09:45',
            description: 'Camila volta e não encontra a mochila',
            type: 'neutral',
            discovered: true
        }
    ]
};

// Export para uso no jogo
if (typeof module !== 'undefined') {
    module.exports = GAME_DATA;
}

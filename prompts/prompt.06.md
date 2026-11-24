# PROMPT 06 — CONSTRUÇÃO DA BIBLIOTECA MUNICIPAL
## Projeto: A Vida Lá Fora

### OBJETIVO

Transforme o prédio retangular roxo que atualmente representa a biblioteca no jogo A Vida Lá Fora em uma biblioteca municipal moderna, bonita, acolhedora e detalhada.

Quero uma construção 3D no estilo de jogos de simulação de vida, com uma fachada branca, detalhes em azul, painéis verticais de madeira, grandes janelas de vidro, entrada central, jardins e uma calçada ampla.

O resultado deve seguir fielmente a seguinte descrição visual: um edifício moderno, predominantemente branco, com um volume central mais alto, uma placa azul com o nome BIBLIOTECA MUNICIPAL, duas grandes áreas envidraçadas nas laterais e uma entrada central recuada, protegida por uma cobertura azul.

**NÃO CRIE UMA IMAGEM PARA SUBSTITUIR O PRÉDIO. CONSTRUA A BIBLIOTECA UTILIZANDO GEOMETRIA 3D REAL, MATERIAIS E OBJETOS DO PRÓPRIO JOGO.**

Não é necessário utilizar imagens externas.

### 1. PRESERVE A ESTRUTURA DO JOGO

Antes de começar, analise o código responsável pela construção do Centro da Cidade e localize o objeto retangular roxo que representa a biblioteca.

Modifique essa construção existente.

- Não crie outro projeto.
- Não refaça o jogo do zero.
- Não crie uma segunda biblioteca sobre a primeira.
- Preserve a posição geral e a escala do edifício sempre que possível.
- Não altere a casa, a AFESU Veleiros, a praça ou os outros locais.
- Não modifique os controles do personagem.
- Não altere a câmera global nem o sistema de movimentação.
- Preserve os sistemas de colisão e navegação que já funcionam.

Remova ou substitua a aparência antiga somente depois de identificar corretamente a construção.

### 2. ARQUITETURA PRINCIPAL

Construa uma biblioteca moderna com uma fachada predominantemente branca.

O edifício deve ter três partes visuais principais:

**VOLUME CENTRAL**
- Parte central mais alta que as laterais.
- Fachada branca.
- Placa institucional azul na região superior.
- Entrada principal localizada abaixo da placa.
- Painéis verticais decorativos de madeira nas laterais do volume central.

**ALA ESQUERDA**
- Construção mais baixa que o volume central.
- Fachada branca.
- Grandes janelas retangulares com molduras azuis.
- Interior parcialmente visível através dos vidros.

**ALA DIREITA**
- Construção semelhante à ala esquerda.
- Fachada branca e acabamento azul.
- Grandes janelas com molduras organizadas.
- Continuidade arquitetônica com o volume central.

As três partes devem formar um único edifício, com paredes conectadas, proporções coerentes e profundidade tridimensional.

Não faça o prédio parecer uma caixa roxa com janelas simplesmente coladas na superfície.

### 3. LETREIRO PRINCIPAL

Na parte superior do volume central, crie uma placa retangular azul-escura.

O texto deve ser exatamente:

BIBLIOTECA
MUNICIPAL

Utilize letras brancas, grandes, grossas e legíveis.

À esquerda do texto, coloque um símbolo simples de livro aberto, também em branco.

A placa deve ser proporcional à fachada e centralizada acima da entrada.

Construa a placa como um objeto tridimensional com espessura discreta, integrado à parede.

O texto precisa ser legível à distância normal da câmera do jogo.

Não invente palavras adicionais nem use letras aleatórias.

Se o projeto possuir um sistema de textos 3D, utilize-o. Caso contrário, implemente a solução mais compatível com a tecnologia já utilizada, sem criar uma imagem plana para substituir toda a fachada.

### 4. PAINÉIS VERTICAIS DE MADEIRA

Nas laterais do volume central, adicione painéis verticais estreitos de madeira marrom.

Os painéis devem:
- Ser distribuídos verticalmente.
- Ter pequenas separações entre si.
- Apresentar variações sutis de tonalidade.
- Ter profundidade real.
- Estar alinhados do topo da fachada até próximo à entrada.

Use madeira em tom natural, sem exagerar na saturação.

Esses painéis devem contrastar com o branco das paredes e o azul da placa.

Não transforme toda a fachada em madeira. Ela deve ser apenas um detalhe arquitetônico.

### 5. JANELAS GRANDES

Construa grandes janelas retangulares nas alas esquerda e direita.

Utilize:
- Molduras azuis.
- Vidros azul-claros.
- Divisões verticais e horizontais discretas.
- Pequena profundidade entre o vidro e a parede.
- Reflexos suaves, se o motor gráfico suportar.

As janelas devem ser simétricas ou visualmente equilibradas em relação à entrada principal.

Através delas, deve ser possível perceber que existe uma biblioteca no interior.

Adicione estantes com livros coloridos atrás dos vidros, posicionadas a uma distância adequada das janelas.

As estantes devem ser objetos tridimensionais, e não imagens coladas no vidro.

Se a transparência do motor gráfico causar problemas visuais, utilize materiais simples que mantenham a aparência de vidro estilizado.

### 6. ENTRADA PRINCIPAL

Construa a entrada no centro da fachada.

A entrada deve apresentar:
- Duas ou mais portas de vidro com molduras escuras.
- Batentes tridimensionais.
- Uma cobertura horizontal azul sobre as portas.
- Paredes laterais azuis delimitando o acesso.
- Pequenos degraus ou uma plataforma de entrada.
- Uma rampa de acesso integrada ao piso.

A entrada deve parecer recuada em relação à fachada principal, criando profundidade.

A cobertura azul deve se projetar ligeiramente para a frente, com espessura visível e iluminação discreta na parte inferior.

As portas precisam estar alinhadas com a placa superior.

Não bloqueie a passagem com paredes invisíveis ou objetos decorativos.

Mantenha a entrada preparada para uma futura implementação de acesso ao interior, caso essa funcionalidade ainda não exista.

### 7. INTERIOR VISÍVEL PELAS JANELAS

O interior deve ajudar a identificar imediatamente o edifício como uma biblioteca.

Atrás das janelas, crie:
- Estantes altas de madeira.
- Livros organizados em diferentes cores.
- Mesas de leitura discretas.
- Cadeiras.
- Iluminação interna suave.

Organize as estantes paralelamente às paredes ou em fileiras coerentes.

Os livros devem ter volumes simples e cores variadas, mantendo o estilo low-poly.

Não coloque todos os objetos amontoados perto das janelas.

O interior deve parecer organizado, mesmo que ainda não seja explorável pelo personagem.

Se já existir um interior funcional, preserve-o e adapte a fachada para permitir sua visualização.

### 8. JARDINS E VEGETAÇÃO

Crie jardins organizados dos dois lados da entrada.

Inclua:
- Canteiros baixos.
- Arbustos verdes volumétricos.
- Pequenas flores brancas, quando apropriado.
- Plantas decorativas próximas à porta.
- Árvores nas laterais ou no fundo do edifício.

Os canteiros devem ter bordas definidas e estar conectados ao terreno.

Distribua a vegetação de forma equilibrada, criando uma composição semelhante nos dois lados da fachada sem exigir simetria perfeita.

Não coloque árvores na frente das janelas, da placa ou da porta.

Evite vegetação excessiva que esconda a arquitetura.

### 9. BANCOS E MOBILIÁRIO EXTERNO

Adicione bancos de madeira com estruturas metálicas escuras nas laterais da entrada.

Os bancos devem:
- Ter assento e encosto.
- Apresentar geometria tridimensional.
- Estar posicionados sobre a calçada.
- Manter espaço livre para a circulação.

Coloque uma lixeira próxima a um dos bancos, sem bloquear o caminho.

Utilize objetos discretos, com cores coerentes com a fachada.

Não espalhe mobiliário aleatoriamente.

### 10. ILUMINAÇÃO EXTERNA

Adicione dois postes de iluminação pública, um de cada lado do caminho principal, mantendo uma composição equilibrada.

Utilize:
- Postes escuros.
- Luminárias retangulares ou geométricas.
- Luz branca suave.
- Sombras coerentes com a iluminação global.

Acrescente pequenas luminárias sob a cobertura azul da entrada, se isso for compatível com o sistema de iluminação existente.

A iluminação deve valorizar a fachada sem deixar o cenário excessivamente brilhante ou escuro.

### 11. CALÇADA E ACESSIBILIDADE

Organize o terreno em frente à biblioteca.

Construa:
- Calçada ampla em tons de cinza-claro.
- Pavimentação com placas retangulares.
- Caminho central levando diretamente à porta.
- Meio-fio junto à rua.
- Faixa de piso tátil amarelo próximo à travessia, se houver uma rua nessa área.
- Rampa de acesso integrada à entrada.

O piso deve estar nivelado e conectado ao terreno existente.

Não deixe lacunas entre as placas, superfícies flutuando ou objetos atravessando o chão.

Garanta que o personagem consiga caminhar pela calçada até a entrada.

### 12. ESTILO VISUAL E ACABAMENTO

Mantenha o estilo 3D low-poly estilizado de A Vida Lá Fora.

A biblioteca deve ter:
- Formas simples, mas bem construídas.
- Paredes com profundidade real.
- Molduras e esquadrias tridimensionais.
- Materiais coerentes.
- Cores harmoniosas.
- Iluminação natural.
- Sombras suaves.
- Proporções adequadas à escala do personagem.

Não utilize fotografias como texturas.

Não utilize uma única imagem plana para representar o edifício inteiro.

A fachada, as janelas, a placa, a cobertura, os painéis de madeira e os jardins devem ser construídos com objetos 3D.

Quero uma aparência visual caprichada, como a de um cenário de jogo comercial, sem abandonar a identidade estilizada do projeto.

### 13. REGRAS TÉCNICAS

Antes de implementar, examine o código responsável pelo cenário.

Identifique:
- A posição e as dimensões do prédio atual.
- A orientação da fachada frontal.
- A altura do terreno.
- A posição do personagem.
- Os sistemas de colisão.
- A iluminação.
- A câmera.
- Os componentes de arquitetura já existentes.

Reaproveite os componentes disponíveis sempre que possível.

Evite duplicar geometrias, criar superfícies sobrepostas ou adicionar objetos desnecessários.

Não mude a escala global do mundo.

Não mova permanentemente o personagem para compensar erros de posicionamento do prédio.

Não altere os outros cenários nem as funcionalidades já implementadas.

Faça apenas as mudanças necessárias para transformar a biblioteca.

### 14. TESTE O RESULTADO

Depois de implementar, execute o jogo e confira a biblioteca no ambiente 3D.

Verifique se:
1. O antigo bloco roxo foi substituído pela nova arquitetura.
2. A fachada branca possui detalhes azuis e painéis de madeira.
3. A placa BIBLIOTECA MUNICIPAL está legível.
4. As janelas são grandes e estão alinhadas.
5. As estantes e os livros são visíveis através dos vidros.
6. A entrada central possui portas e cobertura azul.
7. Os jardins estão distribuídos dos dois lados.
8. Os bancos estão apoiados corretamente no piso.
9. A calçada está conectada ao terreno.
10. O personagem e a câmera continuam funcionando.
11. Os outros locais do jogo permanecem intactos.
12. Não existem objetos flutuando, geometrias atravessadas ou falhas visuais evidentes.

Corrija os problemas encontrados antes de concluir.

## RESULTADO FINAL ESPERADO

Uma biblioteca municipal moderna, com fachada branca, detalhes azuis, painéis verticais de madeira, placa institucional com livro aberto, grandes janelas revelando estantes, entrada central com portas de vidro, jardins, bancos, postes e calçada ampla.

A construção deve reproduzir essa composição arquitetônica dentro do universo 3D de A Vida Lá Fora.

**PRIORIDADE MÁXIMA: reproduzir fielmente a arquitetura descrita, construir todos os elementos em 3D e preservar o funcionamento do jogo.**     
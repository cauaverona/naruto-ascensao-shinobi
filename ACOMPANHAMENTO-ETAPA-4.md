# Acompanhamento permanente da Etapa 4

**Escopo:** concluir Naruto Clássico sobre a campanha existente. A Etapa 5 permanece fora do planejamento de execução.
**Base auditada:** v0.5.13. **Versão local verificada:** v0.5.94.
**Referências:** [Projeto Mestre 2.0](Projeto_Mestre.md), *Expansão e consolidação da Etapa 4* (4.1–4.15) e *Sistemas fundamentais, liberdade narrativa e conclusão de Naruto Clássico* (4.16–4.37), enviados como planejamento oficial.

## Como ler e atualizar

- **Implementado** indica uma função disponível e com efeito verificável durante o jogo. **Parcial** indica que há uma parte jogável, faltam requisitos ou há somente dados e apresentação em parte do sistema. **Ausente** indica que a capacidade descrita ainda não existe na jogabilidade.
- Cada pacote depende dos indicados na abertura da seção. Cada linha tem uma evidência da base e um critério de aceitação para o trabalho restante. Após cada versão, registrar a versão, saves utilizados, testes executados, regressões encontradas e estado das linhas afetadas.
- Os testes automatizados existentes são evidência sobre as funções que executam. Percurso manual ou por automação de navegador é registrado à parte. Validar o caminho normal de entrada, a saída da atividade, a retomada e as consequências antes de marcar uma entrega como pronta.
- O Diário registra o conhecimento adquirido em jogo. Este acompanhamento descreve capacidades e testes sem listar gatilhos privados, localizações ocultas ou combinações para desfechos raros. Decisões criativas que mudem uma rota de campanha serão confirmadas com o responsável antes do respectivo pacote.

## Diagnóstico da v0.5.13

**Implementado e jogável no escopo já entregue.** Criação e personalização, matrícula, aulas e treinos dos 12 atributos da ficha, graduação com repescagem, saves com exclusão e transferência, atlas de áreas visitadas, calendário com tardes livres e descanso, treinos de jutsu com cancelamento, equipe Genin com escolha variável de sensei e colegas, quatro missões D, comércio básico e compra e uso no Ichiraku. As missões D podem ser adiadas. A história pode ser percorrida em 16 capítulos até o Vale. Os nove mapas, sprites, retratos e animações existentes fazem parte da base a preservar.

**Parcial.** As escolhas já produzem efeitos em algumas fases, vínculos e no final. A progressão principal usa uma sequência de capítulos e condições próprias de cada arco. O combate tem iniciativa, distância, guarda, substituição, clones, apoio pontual e inimigos com estilos distintos. O Projeto Mestre define 15 atributos. Fūinjutsu, Senjutsu e Ninjutsu médico já existem no modelo, mas os treinos e usos do jogador precisam de trilhas próprias. As práticas de selamento e medicina do Clássico entram em D. Senjutsu fica condicionado à etapa em que seu uso for apropriado. Confrontos e habilidades próprias de personagens já influenciam os duelos. Os sistemas de governo e facções, especializações de clã, combate cooperativo completo e desfechos alternativos encadeados exigem implementação.

**Ausente como sistema jogável.** Motor de consequências entre arcos, catálogo universal de contratos de missão e de invocação, governo funcional, hospital persistente, distritos de clã, transformação universal, fases reutilizáveis de chefe e armas únicas com posse persistente. A arte ou a aparição de um personagem por si só não encerra o requisito do sistema associado.

### Áreas e ligações verificadas no código

| Área | Uso atual na campanha | Pendência de conteúdo |
| --- | --- | --- |
| Rua da Academia | Matrícula, moradia, quadro, Ichiraku, vendedores, missões e retornos à vila. | Serviços e bairros restantes, com horários e mudanças de governo. |
| Sala de Iruka | Aulas e prova escrita. | Rever uso após a graduação junto à mentoria e às rotinas. |
| Campo de Treino | Sparring, treino de atributos e técnicas, atividades de equipe e missões D. | Treinos coletivos, mestres, objetivos opcionais e reação à fase do mundo. |
| Estrada do Riacho | Rastros, acampamento e acesso ao barco. | Duração de viagem, encontros opcionais com persistência e integração à rede de rotas. |
| Vila da Ponte | Cais, trabalhadores, confrontos e desfecho da escolta. | Consequências de longo prazo e novas atividades coerentes com o desfecho. |
| Floresta da Morte | Duas rotas, pergaminhos, torre, encontro narrativo e rota de resgate. | Simulação de equipes, exploração, ameaças, recursos e falha com continuidade. |
| Arena Chūnin | Entrada, preliminar, final e saída para a vila. | Chaves variáveis, preparação livre e avaliação independente da vitória. |
| Fronteira da Areia | Postos, chegada de Gaara e busca por Tsunade com contatos e confrontos. | Relações com facções, acesso e destinos regionais justificados pela campanha. |
| Vale do Fim | Mirante, abrigo de uso único, travessia, confronto e retorno para relato. | Fases reutilizáveis, exploração própria e repercussões após a missão. |

## Ordem de implementação e critérios

### A. Estado do mundo, calendário e informações conhecidas

Base dos demais pacotes. O progresso de campanha é derivado dos marcos existentes. O calendário fornece o horário e os prazos.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.1 Estado global | **Parcial.** A v0.5.14 deriva o momento narrativo do save e o aplica à rotina de dois personagens, ao Ichiraku e ao Diário. | Aplicar condições compartilhadas às missões, locais, serviços, conversas, encontros e apresentações de todas as fases. Testar visitas antes e depois de cada marco relevante. |
| 4.19 Tempo | **Parcial.** Dia, três períodos, treinos, turno livre, descanso, aulas, exame e repescagem funcionam. | Integrar duração e descanso de viagens e missões, eventos agendados e avisos antes de janelas importantes. Testar exploração sem perder a campanha e recarga no limite de um prazo. |
| 4.34 Interface e conhecimento | **Parcial.** Ficha, Diário, atlas, vínculos, calendário, itens, técnicas e navegação por teclado, mouse e toque existem. A v0.5.14 mostra a fase atual. | Integrar catálogo, árvore de evolução, equipe, facções, equipamentos, formas e histórico descoberto. Confirmar que dados ocultos não aparecem e que todas as entradas funcionam por teclado e toque. |
| 4.35 Configuração | **Parcial.** Dificuldade, fidelidade e sorteio de origem e afinidade já são aplicados. | Ligar frequência e intensidade de consequências aos sistemas reais. Oferecer mortalidade apenas se houver suporte jogável. Comparar o mesmo cenário entre configurações. |

### B. Missões, atores e consequências

Depende de A. Começar reutilizando uma missão já completa. Migrar outras apenas após testar a primeira. Regras de disponibilidade e transição alimentam os locais e sistemas de campanha.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.5 Missões modulares | **Parcial.** As quatro missões D compartilham oferta, objetivos, pausa, retomada e recompensa. As encomendas do Ichiraku e da ponte rodam em paralelo. A investigação Uchiha reutiliza o sistema de missões locais com pistas em dois mapas, conferência e decisão persistente. | Unificar descoberta e consequências em mais missões. Testar sobreposição de objetivos, retomada e recompensas em campanhas completas. |
| 4.26 Patentes e mérito | **Parcial.** XP, poder, reputação e patente são distintos. Graduação e promoção Chūnin têm critérios próprios. Há missões D e uma escolta C. | Integrar regras de acesso a missões e avaliação por mérito. Habilitar atividades por patente e preparar funções clássicas. Testar disponibilidade e promoção sem depender só de nível. |
| 4.6 Rotina e condições de NPC | **Parcial.** A agenda mantém a equipe no destino da expedição, alterna postos durante emergências e informa locais conhecidos em Relações. Neji e Hinata frequentam o Dojô Hyūga pela manhã e o Campo de Treino à tarde, conforme a disponibilidade na campanha. | Unificar agenda, presença, conversas e serviços em condições reutilizáveis. Testar NPC em missão, ausência, transição de horário e reaparição válida. |
| 4.20 Simulação de NPC | **Parcial.** A agenda orienta treino próprio, expedições e apoio. Os NPCs têm atributos e técnicas que evoluem por dia, resultados de duelo e repescagem independente que pode alterar a patente. | Persistir objetivos, saúde, localização, facção e histórico de ações. Dar evolução com treinos, missões, promoções e interações próprias. Testar avanço sem encontro com o protagonista. |
| 4.18 História alternativa | **Parcial.** Flags e decisões sustentam resultados locais da escolta, exame, invasão e encerramento. Cenas do calendário verificam pré-requisitos e alternativas já resolvidas. Uma decisão no País das Ondas muda o trabalho de retorno à vila. | Registrar evento, pré-requisitos, atores, estado, saídas e dependências. Integrar consequências de longo prazo, substituições e invalidar eventos impossíveis. Testar continuidade das rotas em saves separados. |
| 4.13 Eventos dinâmicos | **Parcial.** Há eventos ao amanhecer e à noite. Eles são reavaliados a cada cena e impedem a repetição de uma consequência já registrada. | Usar a mesma infraestrutura de 4.18 para eventos opcionais, reações e mudanças de relação. Testar que eventos válidos ocorrem, os invalidados não executam e o jogador descobre apenas o que presenciou ou apurou. |

### C. Estruturas de Konoha e economia

Depende do calendário de A e dos contratos e condições de B. A governança e a recuperação passam a funcionar antes de migrar o desfecho da invasão.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.2 Torre e governança | **Parcial.** A fachada circular na Rua da Academia leva à recepção de Aki, ao balcão de Daizen, à guarda de Itsuki e ao gabinete. A campanha determina quem atende e quando o acesso é suspenso. Daizen gerencia as ordens de rank D e recebe três entregas com a mesma conclusão do sensei. Aki consulta o arquivo da equipe, e o relatório da evacuação libera uma ordem opcional de reposição. | Expandir as missões especiais e os efeitos dos relatórios na recuperação da vila. Aprofundar as consequências da transição e as alternativas políticas quando a campanha as registrar. |
| 4.3 Serviços e estruturas | **Parcial.** Ichiraku recupera recursos e oferece uma encomenda jogável com recompensa própria. O posto de socorro oferece atendimento diário, com horário que muda conforme a história e recuperação que melhora com a entrega de suprimentos. O Hospital de Konoha tem atendimento, a missão Primeiros Cuidados e formação supervisionada que ensina Palma de Cura. A casa recebeu fachada própria, acesso pavimentado e iluminação noturna. Ela permite descansar, e o mercado vende itens. O Memorial no Campo de Treino oferece registros que mudam com a história, a missão de Maki e treino de cobertura. | Aprofundar a progressão médica, ampliar os registros do Memorial quando a narrativa confirmar os acontecimentos e ampliar a exploração da Floresta de Konoha. A área tem trilhas, um treino repetível, uma coleta ligada ao Hospital e uma missão de investigação e resgate com duas formas de lidar com o encontro. Os bairros de clã usam o sistema comum de 4.17. |
| 4.27 Facções | **Ausente.** Aldeias e grupos aparecem como origem e elenco, e há reputação geral. | Persistir relações por facção e lealdade, aplicar acesso, missões e reações políticas e testar a validade de rotas oferecidas. |
| 4.32 Economia e armas | **Parcial.** Ryō, recompensas, compras, comida e equipamento utilizável existem. | Adicionar venda e inventários contextuais, ajustar preços e modelar propriedade única. Testar compra, venda, recompensa e inexistência de duplicidade de um item único em save e combate. |
| 4.33 Derrota e recuperação | **Parcial.** Duelos podem terminar por rendição, derrota e nova tentativa. A graduação tem repescagem. | Diferenciar consequências entre treino, exame e missão, com retirada, ferimento, tratamento e continuidade. Testar custo e recuperação sem bloqueio permanente. |

### D. Linhagens, mentores e progressão de técnicas

Depende das condições de A e B. Distritos reaproveitam estruturas de C. Primeiro completar uma trilha de clã e uma sem clã. Depois expandir o catálogo.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.16 Clãs e linhagens | **Parcial.** Os 16 clãs e a origem sem clã têm caminhos próprios. Uchiha evolui o Sharingan até três tomoe e tem uma investigação que libera treino de Katon. Hyūga investiga sinais e pratica Jūken e Kaiten no dojô. Uzumaki usa selamento em campo, Nara usa cobertura numa interceptação e Akimichi usa o Tanque Humano para liberar a ponte sul e conferir os mantimentos da patrulha. Yamanaka usa o Pulso Mental para orientar uma ronda. Aburame divide a colônia entre reconhecimento e combate. Inuzuka rastreia com o companheiro em uma patrulha que pode fortalecer a dupla. Senju usa o Segundo Fôlego para levar remédios ao abrigo. Sarutobi usa a Brasa de Cobertura para sinalizar uma ronda. Hōzuki usa a Hidratação Parcial para alcançar um trinco na cisterna e praticar entre pulsos de vazão. Kaguya usa a Espora Óssea para recuperar a maca da ronda e escorar a maca de treino antes do transporte. Kurama usa o Véu dos Sentidos para separar pistas de ecos ilusórios e treina ritmo e timbre com Kurenai na Sala dos Ecos. Fūma testa o retorno da shuriken em dois anéis. Chinoike usa o Olhar Escarlate para recuperar uma folha de expedição e ler o verso de chapas no anexo da Sala dos Selos. Yuki cria uma passagem de gelo para acessar a régua de cheia. | Ampliar os efeitos em exploração e combate, integrar mais missões e residências de clã e testar os perfis ao longo da campanha. |
| 4.17 Residências | **Parcial.** No Dojô Hyūga, Sayo orienta as visitas e a confiança com Hinata ou Neji abre o treino comum. Moradores têm acesso ao caderno. Ren recebe moradores e convidados de Shikamaru para a ronda Nara. Ino orienta uma encomenda na Floricultura Yamanaka, com destinos e recompensas próprios. O Pátio Akimichi oferece um circuito de carga de dois níveis, acessível pela travessa ao sul do Ichiraku. O Canil Inuzuka tem uma pista de faro com o cão do jogador ou com Akamaru. O Horto Aburame tem um treino de voo e retorno dos batedores a partir da leitura do vento. A Sala dos Selos, na Torre do Hokage, oferece treino de conservação e restauro Uzumaki conectado ao caderno da margem. O Pátio do Leque preserva a decisão do registro Uchiha e oferece treino da Chama de Vigília. O Anexo Senju fornece pedidos de reposição que o jogador entrega a Kaede no Hospital. O Posto Sarutobi liga a Torre à ronda e oferece treino de leitura de sinais e de Brasa de Cobertura. O atlas informa o estado das entradas e o motivo do fechamento. Na margem leste da Floresta, o Posto Fūma oferece um circuito de Bukijutsu supervisionado por Tenten. | Estender a integração aos demais clãs, com pessoas, atividades, restrições de acesso e consequências próprias. |
| 4.22 Mentoria | **Parcial.** Senseis ensinam em cenas próprias. Guy ensina a especialização sem clã e Neji ensina visão de campo. As lições de clã usam instrutores do Campo, do Hospital e da Torre, com exercícios, requisitos e recursos. A Floresta de Konoha mantém a mentoria opcional retomável. | Ampliar especialidades, desafios e mentores. Testar mudança de mentor e progressão em campanhas completas. |
| 4.23 Jutsus e maestria | **Parcial.** Catálogo, domínio, treinamento e repertório montado automaticamente. O domínio de Estilhaços de Gelo libera uma segunda prova Yuki. O posto de técnicas oferece treino físico ou de selos conforme a técnica e cobra fôlego ou chakra. | Ampliar aquisição, preparo, custos e efeitos. Integrar variações, limites e configuração persistente do repertório. Testar restrições e efeitos em combate. |
| 4.12 Recompensas e progressão | **Parcial.** Há XP, reputação, bônus condicionais, equipamentos e jutsus aprendidos em ações. | Usar 4.5 para recompensas, 4.32 para propriedade e D para desbloqueio de treino. Verificar recompensa coerente com participação, única, utilizável e preservada no save. |

### E. Equipes e combate estratégico

Depende dos atores de B e da progressão de D. Preserva os turnos e o esquema de controles.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.21 Equipes e senseis | **Parcial.** Sorteio estável, Time Guy, prova dos sinos, diálogos, vínculos e bônus de apoio em missões. | Treinos coletivos, exames em equipe, substituição, evolução dos integrantes e combate com suporte, cura, proteção, foco de alvo e ataques combinados. Testar composições e aliados indisponíveis. |
| 4.24 Turnos e IA | **Parcial.** Iniciativa, alcance, recursos, defesa, clones, substituição e padrões de IA são jogáveis. As técnicas de clã adicionam bloqueio de deslocamento e concentração, rompimento de truques visíveis, ajustes de distância, proteção situacional e recursos específicos. A IA usa as ações disponíveis quando afetada pela sombra ou interrupção de chakra. | Integrar terreno, interações elementais, mais contramedidas de genjutsu e combate cooperativo. Testar estratégias em campanhas completas e informação legível. |
| 4.28 Invocações | **Ausente.** Há encontros e técnicas de personagens, sem contrato ou criatura invocável pelo jogador. | Adquirir e dominar contratos com custos e restrições. Fazer a criatura atuar em combate e persistir o vínculo. Testar limites e combinação com aliados. |

### F. Transformações e fases de chefe

Depende de D e E. O sistema de combate deve expor ativações, duração, gatilhos, mudanças de IA e efeitos com os mesmos pontos de extensão.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.7 Transformação universal | **Ausente.** Técnicas oculares e recursos de personagens têm efeitos isolados. | Tipar ativação, duração, custos, estado, atributos, arte e retorno. Testar ativação, expiração, interrupção e efeitos em jogabilidade. |
| 4.8 Chefes multifásicos | **Ausente.** Há IA própria, guarda e aberturas em duelos de Gaara, Sasuke e outros. | Ligar fases reutilizáveis a gatilhos de HP, turno ou evento, com mudança de repertório, avisos e IA. Testar uma única transição por condição e reinício após derrota. |
| 4.9 Marca da Maldição | **Parcial.** Tem encontro, registro e decisão na história. Falta evolução, ativação com custo e consequências em batalha. | Usar 4.7 e 4.8 para estados distintos, riscos e efeitos visuais próprios. Testar gatilhos, dose, restrições e ritmo do duelo. |
| 4.29 Bijū no Clássico | **Parcial.** Ataque, guarda e contra-ataque de areia funcionam para Gaara. Faltam manifestações progressivas integradas ao sistema. | Testar as manifestações compatíveis de Naruto e Gaara em seus confrontos, com custos, controle, efeitos e fases pertinentes. |
| 4.30 Portões e formas clássicas | **Parcial.** O Byakugan de campo revela uma rota na floresta e permite investigar os sinais da ronda Hyūga. O Sharingan ativo antecipa o tipo de ação do rival, melhora a percepção e, no terceiro tomoe, resiste à interferência de genjutsu e registra selos compatíveis. Portões ainda pendentes. | Usar 4.7 para treinar, ativar, limitar e cobrar consequências dos Portões e de outras formas. Ampliar aplicações de percepção no mapa. |

### G. Campanha, exploração e encerramento

Depende de A–F. Cada arco recebe seus próprios testes de derrota, retorno, retomada e mudança de mundo conforme integra os sistemas anteriores.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.25 Exame Chūnin | **Parcial.** Inscrição, prova escrita, floresta, pergaminhos, preliminar e final funcionam. Há registro de nota e promoção por liderança. | Simular inscritos e classificação, prova com novas estratégias, preparação, oponentes variáveis, eliminação com continuidade e promoção que considere desempenho, mesmo em derrota. |
| 4.10 Quarteto e Kimimaro | **Parcial.** Os quatro confrontos de resgate, retratos, técnicas e vitórias persistentes são jogáveis. Kimimaro não tem encontro. | Integrar o encontro faltante e as fases de cada luta, com escolhas, efeitos e retomada ordenada. |
| 4.11 Sasuke no Vale | **Parcial.** Travessia, confronto contextual, desfecho e relato existem. | Integrar cronologia, repertório, formas e fases de Sasuke. Testar transições, derrota, pós-missão e continuidade em rotas compatíveis. |
| 4.31 Território clássico | **Parcial.** Nove áreas formam a rota principal. | Integrar regiões só quando sustentarem objetivos, serviços ou exploração, com identidade, acessos, viagem e retomada. Testar viagens e colisão em ambos os sentidos. |
| 4.4 Vida nos mapas | **Parcial.** As áreas existentes têm treinos, pistas, atores ou travessias nos respectivos capítulos. | Preencher lacunas da auditoria de mapas com atividades, ameaças, recompensas e exploração contextual. Testar antes, durante e depois do arco. |
| 4.36 Fechamento narrativo | **Parcial.** A campanha chega ao Vale, registra o desfecho e permite continuar explorando. | Ligar governo, eventos e sobreviventes. Persistir vínculos, patente, mestres, técnicas, afiliações, itens e mudanças duradouras. Validar conclusão e exploração posterior em jornadas diferentes. |

### H. Arte, testes e regressão em cada entrega

Apoia A–G desde o início. A rodada final depende de todas as funcionalidades fundamentais do Clássico.

| Subetapa | Estado e evidência | Critério para concluir |
| --- | --- | --- |
| 4.14 Integração visual | **Parcial.** Pixel art, nove mapas, retratos, caminhada e quadros de batalha compõem a v0.5.13. | Preservar a arte aprovada e integrar somente a arte necessária aos novos sistemas. Revisar contorno, transparência, escala, encaixe e legibilidade com o personagem no mapa, no diálogo e em combate. |
| 4.15 Verificação incremental | **Parcial.** Suíte de saves, combate, mapas, progressão e versões offline. | A cada pacote, conferir estado anterior e posterior, recarga durante a interação, regressão e save antigo. Registrar resultados e corrigir falhas antes de avançar. |
| 4.37 Campanha completa | **Parcial.** A suíte cobre o fluxo dos 16 capítulos e condições existentes, e versões anteriores têm verificações no navegador. | Jogar perfis Uchiha, Hyūga, sem clã, Uzumaki, genjutsu e suporte conforme as trilhas forem implementadas. Verificar rotas canônicas e alternativas, exame, governo, derrotas, chefes, missões inválidas, saves, controles, PC, mobile e offline. |

## Entregas e próxima prioridade

### v0.5.14 — Fase narrativa no mundo

- Diário e Calendário exibem o momento atual a partir dos marcos salvos. A fase muda com a história, independentemente de dias, nível ou XP.
- Em um trecho da campanha, a rotina comum de Sasuke acompanha sua disponibilidade na história, inclusive se o jogador voltar ao Campo de Treino. As aparições dos encontros e a memória do personagem usam o fluxo existente.
- Quando a equipe define a rota de evacuação, o Ichiraku abre também pela manhã. A refeição cobra ryō e recupera vida e resistência. Após o relato, o horário habitual volta a valer.
- O save continua no schema 3. Mapas, arte, sprites, retratos e animações são preservados.

**Verificação.** A base v0.5.13 passou em 126 testes. A v0.5.14 passou em 130 testes, incluindo a projeção dos 16 capítulos, recarga do schema 3, avanço livre sem troca prematura de fase, o ciclo da evacuação e os vínculos após mudanças de presença. TypeScript e build passaram. No Chrome offline, cinco cenários no HTML de entrega verificaram compra e recuperação pela manhã, efeito e custo depois de recarregar, retomada do horário usual, presença contextual no Campo e uso por toque emulado. Esta rodada usou checkpoints de teste. A matriz de campanhas completas em todos os perfis continua em 4.37.

### v0.5.15 — Missão piloto de suprimentos

- A oferta, a lista de caixas e o pagamento passaram a usar uma definição da missão. O Diário ganhou pausa e retomada, com a quantidade recolhida preservada no save. A próxima missão só abre após a entrega.
- A entrega salva recompensa e avanço juntas antes das falas. Clicar na seta do diálogo passou a avançar uma única fala.
- **Verificação.** 131 testes e o HTML offline verificado no Chrome. O cenário percorreu adiamento, aceitação, três caixas, pausa, cancelamento de treino, recarga, retomada e oferta seguinte sem repetir o pagamento.

### v0.5.16 — Quatro missões D no fluxo comum

- Suprimentos, Tora, Lacre e Ronda usam a estrutura comum de oferta, pausa, objetivos no Diário e entrega. Missões pausadas liberam o tempo de treino e retiram os objetivos do mapa até serem retomadas.
- **Verificação.** 134 testes, incluindo saves de versões anteriores, retomada, recompensa única e liberação da escolta. No Chrome offline foram testados os suprimentos, a entrega de Tora a partir de um checkpoint, a investigação do Lacre com um palpite errado e a Ronda com rendição, revanche e saída com Tazuna. O duelo da Ronda usou atributos elevados no save de teste.

### v0.5.17 — Primeira missão secundária independente em Konoha

- A missão do Ichiraku foi integrada às interações existentes com Teuchi, o Sr. Gen e Iruka. A missão D da equipe continua disponível. Durante trechos de emergência, a encomenda fica em espera e volta na etapa em que parou.
- A conclusão concede uma refeição de cortesia que pode ser usada uma vez para recuperar vida e resistência.
- **Verificação.** 136 testes, TypeScript e build offline. O cenário no Chrome passou por adiamento, aceitação, ingredientes, entrega, recarga, conversa habitual de Iruka, recompensa e uso da refeição sem gastar ryō nem consumir ações de treino. Os cenários de navegador usam checkpoints para encurtar deslocamentos.

### v0.5.18 — Agenda e presença dos NPCs

- A mesma agenda determina quem aparece nos mapas e o que a aba Relações mostra sobre a localização atual. O painel usa áreas já visitadas e restringe horários a conhecidos e integrantes da equipe.
- Companheiros ficam na expedição depois que o jogador entra na área. Ao voltar temporariamente a Konoha, Iruka continua disponível para retomar a missão.
- Durante a evacuação e a recuperação, Sakura e Shikamaru trabalham em postos da Rua da Academia e respondem ao andamento do socorro. Iruka muda sua orientação enquanto as aulas estão suspensas.
- **Verificação.** 138 testes, checagem TypeScript e build. No Chrome offline, testados a escolha de partida, a equipe em campo depois da recarga, a volta por uma saída do mapa e os diálogos à noite durante a emergência e a recuperação.

### v0.5.19 — Mentoria de taijutsu com Lee e Guy

- O vínculo com Rock Lee abre a série de cadência. Concluir a série libera o condicionamento com Guy, que pode ser feito em outras tardes.
- Os dois exercícios usam o minijogo de ritmo e desenvolvem atributos distintos. Terminar uma série gasta ação e resistência. Interrompê-la preserva os dois recursos. O Diário registra a orientação recebida.
- **Verificação.** 140 testes, checagem TypeScript e build. No Chrome offline, a partir de um save de Academia, testados o cancelamento, os dois minijogos com entradas de teclado, os ganhos, a recarga e o acesso à conversa normal de Guy após a série do dia. As verificações de navegador partem de checkpoints, e os testes de agenda e das missões anteriores foram repetidos no HTML novo.

### v0.5.20 — Evolução dos NPCs ao fechar o dia

- A agenda determina se cada personagem treina, está em expedição ou trabalha no apoio à vila. Cada atividade desenvolve atributos diferentes. Os dias de expedição e de apoio substituem a prática de técnicas daquela tarde.
- O elenco do Time Guy ganhou treinos próprios. Relações mostra as últimas atividades de conhecidos e da equipe. O histórico guarda quatro registros por NPC e o painel mostra os dois mais recentes.
- Para manter a progressão previsível em jornadas longas, o crescimento automático de cada atributo tem um teto de seis pontos acima do valor inicial daquele personagem. Atributos que já ultrapassavam o teto são mantidos. O domínio de técnicas continua limitado a 100.
- **Verificação.** 144 testes, TypeScript e build. No Chrome offline, a ordem de dormir a partir de saves antigos foi executada na Academia, com a equipe em expedição e durante a evacuação. Foram conferidos ganhos distintos, privacidade do histórico e recarga. O formato do save continua no schema 3.

### v0.5.21 — Aprendizado próprio aplicado ao combate

- As técnicas narrativas de Sasuke e Naruto mantêm o domínio inicial das versões anteriores. Seus treinos passam a registrar ganhos de domínio e o combate consulta esse valor.
- Uma especialidade do elenco entra no repertório quando a rotina de treino atende aos requisitos da técnica. A escolha da IA considera o alcance e os recursos do duelo.
- **Verificação.** 146 testes, TypeScript e build. No Chrome offline, um cenário iniciado em checkpoint confirmou um NPC aprender uma técnica durante o sono do jogador, conservar o domínio após recarregar e usá-la em um duelo. Foram repetidas verificações da agenda, da expedição e da evacuação na versão final.

### v0.5.22 — Resultados dos duelos e revisão com parceiros

- Cada parceiro registra vitórias, derrotas e rendições separadamente. O histórico individual começa nos duelos jogados nesta versão, e o placar geral anterior é preservado.
- Após um duelo concluído, o jogador pode revisar a técnica mais usada e desenvolver um atributo, ou fortalecer a parceria. A conversa é opcional, salva o ganho e só pode ser concluída uma vez por duelo. A rendição não abre a revisão.
- **Verificação.** 149 testes, TypeScript e build. No Chrome offline, foram executados um duelo com vitória e um encerrado por rendição. O teste usou atributos de treino elevados e conferiu recarga, registro por parceiro, ganho de atributo e confiança e ausência de recompensa duplicada.

### v0.5.23 — Repescagem independente dos colegas

- A turma tem uma repescagem no dia 13. Colegas aptos fazem sua própria prova, com resultado calculado a partir do domínio do Bunshin e do controle de chakra. Um aprovado recebe a patente Genin. Resultados já registrados nos saves antigos continuam válidos.
- A prova mantém equipes já formadas. Personagens indisponíveis não entram na seleção dos colegas nem fazem a prova. Assim, quando o elenco é menor que o previsto, a formação usa os candidatos disponíveis.
- **Verificação.** 153 testes, com aprovação, reprovação, conservação de equipe e reconciliação de patente. No Chrome offline, uma jornada do dia 12 mostrou o agendamento, passou pela repescagem ao dormir e reabriu com a patente nova e a equipe anterior.

### v0.5.24 — Cenas condicionadas ao estado do mundo

- O ciclo do dia reconsulta as condições após cada cena. A seleção e a confirmação verificam o dia, os pré-requisitos e as alternativas já registradas. Consequências confirmadas não se repetem ao recarregar.
- A revisão usa duas rotas já existentes da Academia e conserva as condições da repescagem. Escolhas que deixaram de estar disponíveis não aplicam consequências.
- **Verificação.** 155 testes, TypeScript e build offline. Foram testadas as duas rotas da noite da Academia, a recarga após uma escolha, a repescagem e os duelos das entregas anteriores. Os cenários de navegador partem de checkpoints.

### v0.5.25 — Uma remessa do País das Ondas

- Uma decisão já registrada no País das Ondas altera as etapas e os itens recebidos na missão opcional da remessa. Jornadas antigas sem registro podem avançar pela rota de conferência da documentação.
- A missão pode ser adiada e retomada pelo diário. A entrega guarda o progresso e a recompensa antes de exibir o resultado.
- **Verificação.** 157 testes, TypeScript e build offline. As duas rotas foram jogadas no Chrome a partir de checkpoints. A conferência incluiu uma escolha incorreta recuperável, recarga, progresso da missão principal e pagamento único.

### v0.5.26 — Posto de socorro na Rua da Academia

- Após o relatório da evacuação, a equipe atende pela manhã e à tarde para recuperar até 18 PV. Com a chegada de Shizune, o local também atende à noite, com recuperação de até 24 PV e 10 CH. O posto aparece no mapa e o diário informa sua disponibilidade.
- O atendimento é gratuito e fica disponível uma vez por dia. Adiar ou visitar com os recursos recuperáveis cheios preserva o atendimento. Durante a escolta que usa o mesmo local, o objetivo da campanha tem prioridade.
- **Verificação.** 159 testes, TypeScript e build offline. No Chrome, checkpoints confirmaram a entrada pelo mapa, o registro no diário, adiamento, custo zero, limite preservado após recarga, fechamento inicial à noite e atendimento noturno com Shizune. As duas rotas da remessa foram reexecutadas na versão final. O save permanece no schema 3.

### v0.5.27 — Torre do Hokage

- A entrada tem um marcador no mapa, a sudeste da Academia. Pela praça, siga para o sul e vire à direita no caminho de pedra. Você entra com a tecla E. A porta sul do salão dá acesso de volta à rua.
- Hiruzen Sarutobi atende no gabinete na primeira parte da campanha. Tem sprite e retrato próprios em pixel art. A orientação muda conforme a Academia, a graduação, as missões ou o exame.
- O balcão compartilha o progresso do sensei e do Diário. Após o teste dos sinos, o jogador pode adiar e aceitar a ordem disponível. Uma ordem em curso pode ser pausada e retomada sem perder objetivos concluídos. Os relatórios dessas missões continuam com o sensei.
- A situação administrativa acompanha os marcos narrativos já existentes. O acesso fecha durante o alarme, a recepção atende durante a transição e o gabinete muda de ocupante com o retorno registrado. Saves anteriores mantêm progresso e posição, com recuperação para a entrada quando a nova fachada ocupa o ponto antigo.
- **Verificação.** 161 testes, TypeScript e build offline. No Chrome, o jogador caminhou da praça até Hiruzen, conversou com ele, gerenciou uma missão no balcão, recarregou o save dentro da Torre e voltou à rua. Checkpoints verificaram os estados do gabinete, a remessa da ponte e o posto de socorro.

### v0.5.28 — Arte da Torre e da equipe administrativa

- A fachada passou de 110 para 238 pixels de largura na escala nativa. A planta visual é circular, com telhado de barro, janelas curvas e escadaria central. O caminho de pedra continua saindo da praça e a entrada permanece acessível pela Rua da Academia.
- Hiruzen, Aki, Daizen e Itsuki agora usam as folhas de frente, perfil e costas e o atlas de retratos do elenco. As artes foram geradas no ImageGen a partir da direção em pixel art e da referência fornecida, recortadas na grade do jogo e reduzidas com alfa binário. O manifesto guarda a origem e as dimensões. Os retratos anteriores foram comparados pixel a pixel.
- Aki consulta o estado do gabinete e das ordens com base na campanha. Daizen gerencia o trabalho da equipe e Itsuki explica o acesso ao gabinete e a saída. As conversas mantêm a caixa de diálogo comum do jogo.
- **Verificação.** 161 testes, TypeScript, build offline e percurso no Chrome. Foram conferidos o acesso, os quatro retratos no jogo, as conversas, a missão pelo balcão, a recarga dentro da Torre e a retomada de saves antigos próximos à fachada.

### v0.5.29 — Entregas de campo e arquivo da Torre

- Daizen pode receber a entrega de Suprimentos do campo, Captura de Tora e A ronda das lanternas. O sensei continua disponível. A mesma conclusão aplica ryō, experiência, reputação e vínculos uma única vez, em qualquer dos dois locais. Missões pausadas precisam ser retomadas. A investigação do lacre continua com o sensei após reunir as pistas.
- Aki mostra o arquivo das missões Rank D e dos relatórios de campanha já entregues. A data das novas conclusões fica guardada mesmo após sair do histórico do Diário. Saves antigos usam os registros e as evidências disponíveis, sem atribuir datas desconhecidas.
- **Verificação.** 165 testes, TypeScript e build offline. Os testes automatizados comparam a entrega à Torre à feita com o sensei. No Chrome, checkpoints confirmaram as três entregas, o adiamento, a pausa, a retomada, a recarga, o pagamento único e a consulta ao arquivo. O percurso e as quatro conversas da Torre foram reexecutados.

### v0.5.30 — Reposição do posto de socorro

- O relatório da evacuação libera a ordem opcional Suprimentos para o posto em ambas as rotas. Aki indica a ordem pelo arquivo, Daizen entrega a guia, Sr. Gen separa a caixa certa e a equipe do posto assina a entrega. Recusar a ordem ou indicar a caixa errada deixa o próximo passo disponível.
- O posto reforça o estoque ao receber a caixa. Cada atendimento passa a recuperar até 26 PV, ou 32 PV e 10 CH com Shizune. O horário, o limite diário de atendimento e o fechamento durante a escolta são respeitados. O Diário avisa quando a entrega precisa aguardar a abertura do posto.
- Daizen paga 60 ryō uma única vez ao receber o recibo. Os passos e a melhoria ficam gravados no save. A missão ocupa o tempo de exploração do jogador e preserva as ações disponíveis para treino.
- **Verificação.** 168 testes, TypeScript e build offline. Testes cobriram as duas rotas da evacuação, a entrega após um atendimento já usado no mesmo dia, a reserva do posto durante a escolta e a recarga. No Chrome, foram conferidos o fluxo completo a partir de checkpoints, a escolha incorreta da caixa, o horário do posto, a recuperação reforçada e o pagamento único. As interações do posto, da Torre e da remessa da ponte passaram novamente.

### v0.5.31 — Hospital de Konoha e Primeiros Cuidados

- O hospital fica a sudoeste da praça da Academia. A fachada inspirada na arquitetura de Konoha e o sprite e retrato de Kaede foram criados com ImageGen, recortados na grade nativa e registrados no manifesto de arte. Dentro há recepção, leitos de observação, estoque e mesa de controle de chakra.
- A recepção atende pela manhã e à tarde. A emergência e a escolta reservam a ala. O retorno de Tsunade amplia o plantão até a noite e eleva a recuperação de até 28 PV e 6 CH para até 36 PV e 14 CH. Hospital e posto compartilham o registro diário, inclusive nos saves antigos.
- Após o relatório da evacuação, Kaede oferece Primeiros Cuidados. O jogador escuta um morador e pratica controle de chakra em um exercício que pode ser interrompido ou repetido. Com 45 pontos ou mais, pode voltar à recepção e receber uma vez 48 XP ao todo e progresso em Controle de chakra. As ações de treino do dia continuam disponíveis.
- **Verificação.** 170 testes, TypeScript e build offline. No Chrome, o percurso foi feito com teclado, o exercício foi interrompido e concluído em seguida e a recompensa foi conferida após recarregar. Testes cobriram horário, ala reservada, atendimento compartilhado e a regressão das interações da Torre e do posto. Os retratos anteriores foram comparados pixel a pixel.

### v0.5.32 — Casa do protagonista

- A casa a oeste do hospital ganhou fachada residencial em pixel art, com telhado de terracota, floreiras, cortina verde e luz na janela e na porta à noite. A arte foi criada no ImageGen, recortada na grade de 120 × 89 pixels e registrada no manifesto.
- O caminho de pedra liga a casa ao hospital e à rua principal. A posição no mapa, a ação na porta e o ponto de retorno ao amanhecer usam a mesma referência da campanha.
- **Verificação.** 170 testes, TypeScript e build offline. No Chrome, foram conferidos o percurso a pé, as opções de continuar a tarde e descansar, o sono, o amanhecer, a recarga na porta e a regressão de atendimento e Primeiros Cuidados no hospital.

### v0.5.33 — Formação médica supervisionada

- Depois do retorno de Tsunade e da conclusão de Primeiros Cuidados, Kaede pode inscrever o jogador. A formação exige Controle de chakra 5 e Ninjutsu 4. A recepção e o Diário indicam o próximo passo.
- A calibração na faixa móvel exige 55 pontos. A avaliação de selos exige 65. Cada avaliação jogada até o fim consome 6 CH. Interromper preserva recursos e a última etapa confirmada.
- A aprovação ensina Palma de Cura com 35% de domínio e desenvolve Ninjutsu médico. A técnica ocupa um turno, custa 9 CH e recupera PV do próprio usuário uma vez por duelo em qualquer distância. O valor é limitado pelo máximo de PV e pelo teto de 18. A animação de recuperação é exibida na prova e em combate.
- **Verificação.** 172 testes, TypeScript e build offline. No Chrome, checkpoints permitiram conferir o requisito ausente, a inscrição, as duas provas jogadas, a interrupção, o custo, a recarga e a técnica na ficha. Um duelo com Neji confirmou a recuperação real e o bloqueio do segundo uso. As interações da casa e do hospital também foram reexecutadas.

### v0.5.34 — Memorial de Konoha

- O monumento fica no noroeste do Campo de Treino e tem um marcador no atlas. A inscrição pode ser lida desde a Academia. A ronda, a evacuação e o relato do Vale entram na lista quando seus resultados são confirmados na campanha. Os detalhes da evacuação refletem a rota escolhida.
- Depois da ronda, Maki oferece O Legado dos que Partiram. A missão tem uma leitura, uma decisão sobre a retirada, seis sinais de cobertura e a entrega do relato. O jogador pode interromper ou repetir a avaliação. O exercício exige 45 pontos e a entrega rende uma vez 50 XP, 2 de reputação e afinidade com o colega que participou, quando houver. A missão preserva as ações de treino disponíveis.
- A conclusão libera Treino de cobertura, que desenvolve Percepção e Controle de chakra. Cada sessão concluída usa uma ação de treino e 4 RES. O companheiro escolhido aparece no exercício. Laços fortes ampliam a faixa de acerto. Kakashi visita o local em algumas manhãs quando está em Konoha, sem sobrepor as saídas da equipe.
- **Verificação.** 175 testes, TypeScript e build offline. O Chrome confirmou a caminhada, os registros, a recusa, o erro recuperável, o cancelamento, a aprovação, a recarga do save, a recompensa única, o treino repetível e a visita de Kakashi. A casa, o hospital e o uso de Palma de Cura em combate passaram novamente.
- **Pendente.** O registro nominal de Hiruzen depende de a campanha confirmar seu destino na rota canônica. O encerramento de seu mandato na Torre não determina esse registro.

### v0.5.35 — Floresta de Konoha

- Uma trilha sinalizada no oeste do Campo de Treino leva à Floresta de Konoha. A área tem duas pontes sobre o riacho, uma clareira, um abrigo e um circuito com retorno à vila. A patrulha fecha a entrada durante a evacuação ou escolta.
- A clareira oferece Leitura de rastros. O treino usa quatro rodadas de identificação visual e desenvolve Percepção e Inteligência. Cada sessão concluída custa 1 ação e 2 RES. Tenten ensina o exercício em algumas tardes quando está disponível. Interromper o exercício preserva a ação e o fôlego.
- Após Primeiros Cuidados, Kaede oferece O canteiro depois da chuva. O jogador consulta as anotações, identifica duas amostras em margens diferentes e volta ao Hospital. A recompensa é concedida uma vez e inclui duas compressas que recuperam até 18 PV fora de combate.
- **Verificação.** 178 testes, TypeScript e build offline. No Chrome, foram verificados os acessos nos dois sentidos, as duas pontes, o cancelamento e conclusão do treino, a coleta errada recuperável, a recarga no meio da coleta, a entrega única, o uso da compressa e o bloqueio durante o alarme. O Memorial passou novamente.

### v0.5.36 — Arte da Floresta de Konoha

- A Floresta de Konoha ganhou um atlas em pixel art com carvalhos, cedros, bordos, samambaias, pedras com juncos, pontes de corda e um abrigo de madeira. O chão tem cascalho, variação de luz e água rasa nas margens.
- As copas foram posicionadas para liberar a visão das entradas das pontes. A arte do abrigo e das pontes acompanha o piso que o jogador percorre. As trilhas, os pontos de coleta, o abrigo e a clareira têm a mesma posição nos saves e no mapa.
- **Verificação.** O atlas de 368 × 168 pixels passou no recorte, no alinhamento e na validação de transparência binária. Passaram 178 testes, TypeScript e build offline. No Chrome, foram revistos o mapa, o abrigo de dia e à noite, as duas travessias, a coleta de Kaede com recarga, o treino de rastreio e o retorno ao Campo.

### v0.5.37 — Cenário integrado da Floresta de Konoha

- A floresta recebeu uma pintura completa em pixel art, com sulcos na terra, margens rochosas, espuma no riacho, raízes e vegetação integradas ao terreno. A Estrada do Riacho e a Floresta da Morte serviram de referência para perspectiva e detalhe. A trilha extra na borda sul termina entre um tronco e a vegetação.
- As colisões seguem o piso da nova pintura. A área continua acessível pelo Campo de Treino. As amostras, o treino e o abrigo mantêm o progresso existente. Ao carregar um save com a posição em terreno bloqueado, o jogo busca um ponto próximo antes de usar a entrada.
- **Verificação.** 179 testes, TypeScript e build offline. Inspeção das colisões sobre a pintura. No Chrome, o circuito completo foi percorrido no teclado a partir da entrada, pelas duas pontes e pelo retorno à clareira. A coleta, a recarga de saves, a entrega à Kaede e o rastreio também passaram.

### v0.5.38 — Nitidez e câmera da Floresta de Konoha

- A imagem de 688 × 416 mantém a pintura da v0.5.37 e recupera o detalhe das bordas da trilha, da madeira e das pedras, com reforço local de luminosidade limitado.
- Em tela horizontal, a floresta abre com um nível a menos de aproximação quando a escala padrão é 3× ou maior. O zoom do menu continua disponível. A câmera mantém escala inteira e o mapa usa o traçado e os pontos da v0.5.37.
- **Verificação.** 179 testes, TypeScript e build offline. O Chrome conferiu as escalas em 1366 × 768, 1440 × 900, 1920 × 1080 e em tela vertical, o botão de câmera e a transição de volta ao Campo. Também foram verificados o circuito, a coleta da Kaede e o treino de rastreio.

### v0.5.39 — O Shinobi Desaparecido

- Aki oferece a busca na recepção da Torre depois da ronda da equipe. O jogador examina dois pontos da floresta e interpreta o que encontra. O Diário indica o progresso e o atlas mostra as pistas ainda disponíveis.
- O encontro na trilha sul pode ser resolvido com combate ou um exercício de distração. Rendição, derrota, interpretação incorreta e interrupção deixam o objetivo disponível. O resgate exige encontrar Iori, escoltá-lo pela saída oeste e entregar o relato.
- Iori e Sabi têm sprites em três vistas e retratos de diálogo próprios. O movimento da escolta e as poses de combate usam o sistema de animação existente. A entrega concede uma vez 90 XP, 80 ryō, 3 de reputação e um Pergaminho de rastreio. O pergaminho amplia de 1,65 s para 2,2 s a observação das pegadas na clareira.
- **Verificação.** 183 testes, TypeScript e build offline. No Chrome, passaram a recusa, a coleta das pistas, a rendição, o cancelamento, a distração, a vitória em combate, a escolta após recarregar, a entrega única e o efeito do pergaminho. A coleta da Kaede também passou novamente.

### v0.5.40 — Treino de campo na Floresta de Konoha

- O relatório de resgate deixa uma pista em um ponto visitável da floresta. O encontro depende do horário e da situação da patrulha. O Diário passa a registrar o treino quando o jogador começa a primeira prova.
- A primeira prova usa leitura de pegadas. A segunda usa selos com animação do jutsu e cobra uma ação e o chakra indicado ao concluir a tentativa. O jogador pode interromper as duas provas. A leitura aprovada fica salva para outra visita. A recompensa ensina ou aprimora uma técnica defensiva de combate e concede XP uma vez.
- **Verificação.** 187 testes, TypeScript e build offline. O Chrome confirmou a descoberta, o percurso pelo teclado, a recusa, a interrupção sem custo, a recarga entre as provas e a técnica no catálogo após a conclusão. Os testes de combate confirmaram a defesa aprendida. O resgate anterior passou novamente pelas duas abordagens, escolta e recompensa única.

### v0.5.41 — Polimento das provas de campo

- O rastreio apresenta quatro trechos ilustrados. O jogador distingue marcas de sandália, pegadas de animal, sulcos e rastros de retorno. Em cada trecho, a prova revela a trilha correta após a escolha e aguarda o jogador antes de seguir. Três acertos bastam para avançar.
- O Kawarimi tem cinco arremessos com ritmos diferentes. O jogador observa o preparo e a trajetória antes de acionar a troca na faixa dourada. A cena distingue troca limpa, antecipação e atraso. Três trocas aprovam a prova. O desafio usa a arte da floresta e os sprites do protagonista e do instrutor.
- **Verificação.** 189 testes, TypeScript e build offline. No Chrome, as provas foram concluídas com teclado e mouse. Foram conferidos o toque em tela vertical, o encaixe da interface em tela larga e horizontal compacta, o cancelamento, a recarga entre etapas e a recompensa única em save da versão anterior. As duas abordagens do resgate também passaram novamente.

### v0.5.42 — Descoberta ambiental e suprimentos do Hospital

- Depois de ajudar Kaede com a coleta anterior, a floresta oferece uma trilha opcional de pistas. O jogador observa marcas no cenário, interpreta como abrir um recipiente e leva o registro de volta à vila. O Diário passa a exibir a descoberta após a primeira pista.
- A conclusão libera resina renovável em dois pontos. Cada ponto rende uma porção por dia. Kaede usa duas porções para preparar uma compressa que recupera até 18 PV fora de combate. O registro inicial só pode ser entregue uma vez.
- **Verificação.** 193 testes, TypeScript e build offline. No Chrome, foram conferidos a descoberta em save anterior, o percurso pelo teclado, a tentativa incorreta, a recarga, a entrega única, o consumo de resina na troca, o uso da compressa e a renovação após dormir. As duas provas de campo e as duas rotas do resgate passaram novamente.

### v0.5.43 — Estrutura abandonada na Floresta de Konoha

- A descoberta anterior da floresta deixa uma pista para uma área interna em pixel art. O atlas registra a área depois da primeira visita.
- O nível da água determina a travessia disponível. O jogador pode consultar os sinais de manutenção, sair pelo mesmo acesso e voltar em outro horário. O estado do mecanismo e a passagem aberta ficam no save.
- Na galeria há um registro que rende 45 XP uma vez e um banco que recupera até 12 RES por dia. O descanso preserva PV, chakra, horário e ações.
- **Verificação.** 197 testes, TypeScript e build offline. No Chrome, foram conferidos a entrada oculta no atlas, a travessia nas duas condições, a recarga dentro da estrutura, o registro único e o descanso persistente. O retorno à floresta foi percorrido pelo teclado. Um save com posição incompatível voltou à entrada e permitiu sair durante o alarme. A reserva, a coleta e as provas da mentoria passaram novamente.

### v0.5.44 — Arte da Cisterna da Patrulha

- O interior recebeu rocha estratificada, lajes úmidas, alvenaria com musgo, reflexos azul-petróleo e iluminação de lanternas. A entrada da floresta ganhou um arco de pedra com degraus. A composição usa o mesmo piso, as mesmas posições e o mesmo percurso da v0.5.43.
- O leito fica parcialmente exposto quando o nível baixa. Os degraus, as duas margens e as peças do mecanismo se distinguem pela textura e pela iluminação.
- O [atlas de materiais](game/src/assets/woods-cistern-materials.png), de 576 × 384 pixels, foi gerado com o ImageGen integrado e empacotado sem interpolação. O prompt pediu seis texturas ortográficas em pixel art para lajes, estratos de rocha, água, alvenaria, leito úmido e cedro. A pintura da Floresta de Konoha serviu de referência de escala e acabamento. As referências externas informaram a rocha e a arquitetura. [Camadas de calcário em Mammoth Cave](https://www.nps.gov/maca/learn/nature/rocks-of-mammoth-cave.htm) · [Basílica Cisterna](https://yerebatansarnici.gov.tr/en/about-us/).
- **Verificação.** 197 testes, TypeScript, build offline e validação do atlas PNG. No Chrome, foram inspecionados a entrada e os dois níveis de água com o personagem em escala de jogo. Passaram a travessia pelo teclado, a recarga dentro da cisterna, os mecanismos, o descanso e o atlas do jogo.

### v0.5.45 — Linhagem Yuki e especialização sem clã

- A maestria dos Estilhaços de Gelo libera uma segunda prova no caderno da família. A recompensa entra no repertório e sustenta uma defesa de uso imediato, com custo em chakra, absorção no primeiro impacto e duração limitada.
- A série de Lee e o condicionamento de Guy levam a uma prova física para personagens sem clã. A técnica usa fôlego, só funciona corpo a corpo e conserva mais dano contra a guarda. O posto de técnicas permite aperfeiçoar os dois caminhos.
- Os desbloqueios usam o domínio e o progresso de mentoria já registrados. A versão aceita saves anteriores e preserva a afinidade elemental do jogador Yuki.
- **Verificação automatizada.** 201 testes, incluindo requisitos, tentativas malsucedidas, saves antigos, recarga, custos, alcance, duração da barreira e dano contra a guarda. TypeScript e build offline concluídos.
- **Verificação no Chrome.** Salvamentos da v0.5.44 abriram o Campo de Treino. A prova Yuki pôde ser cancelada sem custo e, numa nova tentativa, ensinou a barreira, usada em duelo após recarregar. O condicionamento e a prova com Guy foram concluídos. Após recarregar, a técnica apareceu com o custo em fôlego, ficou indisponível a média distância e pôde ser usada corpo a corpo.

### v0.5.46 — Byakugan em campo

- A Palma do Jūken abre uma lição com Neji quando chega a 45% de domínio. A prova de leitura do fluxo exige três acertos em quatro passagens. A tentativa completa custa uma ação e 6 CH. A interrupção preserva os recursos.
- A visão permite descobrir um caminho no mapa ao usar 5 CH em um encontro da floresta. O reconhecimento fica no save e o personagem precisa percorrer o caminho revelado para resolver o objetivo. O benefício também pode ser usado no treino de rastreio após encerrar a missão.
- A criação avisa que parte das origens oferece bônus iniciais. A ficha informa quando o treinamento específico da origem sorteada ainda está em desenvolvimento. O sorteio e os saves anteriores continuam compatíveis.
- **Verificação automatizada.** 202 testes, TypeScript e build offline. Os testes cobrem os requisitos da lição, o consumo de recursos, o resultado insuficiente, a recarga, o alcance da leitura e a entrega única após contornar a vigia.
- **Verificação no Chrome.** Um save da v0.5.45 abriu no Campo de Treino. O cancelamento preservou chakra e ações. A prova completada com Neji desbloqueou a visão. O reconhecimento na floresta revelou a passagem, que permaneceu disponível após recarregar. O percurso pelo teclado concluiu a abordagem.

### v0.5.47 — Sombras, expansão, mente e selamento

- Nara, Akimichi, Yamanaka e Uzumaki receberam lições próprias. Os efeitos impedem deslocamento, empurram após a expansão, interrompem o chakra em troca de exposição ou desfazem truques visíveis, respectivamente. Os quatro são aprendidos por exercício e registrados no save.
- **Verificação.** 210 testes, TypeScript e build offline. O Chrome confirmou o aprendizado, a recarga e o catálogo para Nara e Uzumaki. Os testes de combate conferiram os quatro efeitos, seus limites e o comportamento da IA sob restrição.

### v0.5.48 — Enxame e companheiro

- Shino ensina a drenar chakra com o enxame, que pode ser reagrupado durante o duelo. Kiba ensina a investida coordenada com um companheiro nomeado. O vínculo salvo aumenta o dano em dupla e ajuda no treino de rastreio.
- **Verificação.** 214 testes, TypeScript e build offline. O Chrome confirmou os dois treinos, a persistência e o catálogo. Os testes de combate cobriram a drenagem, o reagrupar e a aproximação em dupla.

### v0.5.49 — Primeiras técnicas para todas as origens

- Senju, Sarutobi, Kaguya, Hōzuki, Kurama, Chinoike e Fūma ganharam lições integradas ao Campo de Treino, à Torre ou ao Hospital. Os efeitos foram testados no combate com suas condições de PV, chakra, fôlego, guarda, distância ou munição.
- Com os três blocos, as 13 origens antes limitadas aos atributos passaram a ter treinos e técnicas. A etapa de clãs segue parcial, com evoluções avançadas, distritos e missões específicas a aprofundar.
- **Verificação automatizada.** 230 testes, TypeScript e build offline. A suíte cobre a disponibilidade dos instrutores, falhas recuperáveis, registro no save e efeitos no combate.
- **Verificação no Chrome.** Os caminhos de aprendizagem, recarga e exibição no catálogo foram exercitados para as 13 novas origens ao longo dos três blocos, com saves de versões anteriores. Campo de Treino, Hospital e Torre foram testados pelos diálogos normais. No duelo da v0.5.49, a interface mostrou o consumo de uma porção da colônia Aburame e a reposição ao concentrar.

### v0.5.50 — Evolução do Sharingan

- O primeiro tomoe mantém o ataque de abertura. Acertos confirmados e padrões observados em duelos concluídos alimentam a progressão. O estudo posterior exige domínio, passa por provas canceláveis na Pedra de meditação e conserva o progresso no save.
- A Leitura de Padrões custa chakra e antecipa a categoria da ação rival por duas rodadas seguintes. O efeito melhora a percepção e a leitura de clones. No terceiro tomoe, a visão resiste a interferências do genjutsu enquanto está ativa. A resistência preserva o dano do ataque.
- Selos de técnicas compatíveis são registrados após a execução bem-sucedida do adversário. Aprender a técnica requer prática de selos, atributos e afinidade quando aplicável. Linhagens e técnicas privadas permanecem ligadas às suas origens.
- **Verificação automatizada.** 236 testes, TypeScript e build offline. A suíte cobre acerto e substituição, duração, resistência, técnicas observadas, recursos, duelos distintos, recarga e cópia.
- **Verificação no Chrome.** Um save da v0.5.49 registrou a leitura em duelo e desbloqueou a prova de dois tomoe. Cancelar a prova preservou chakra e ações. Com os padrões registrados, a prova de três tomoe passou. A recarga manteve a forma e a leitura antecipou a ação em duelo. Um selo classificado como observado pôde ser reproduzido na Pedra de meditação e salvo na ficha.

### v0.5.51 — A assinatura na margem

- O Uchiha pode aceitar uma investigação opcional com Aki. Dois registros físicos são consultados no Campo de Treino e na Floresta de Konoha. As anotações ficam no Diário. Os pontos disponíveis aparecem no atlas dos mapas visitados.
- O jogador compara os registros na Torre e pode deixar a decisão sobre a cópia para outra visita. A escolha final muda o que aparece no arquivo e garante 65 XP e 55 ryō uma única vez. Há uma conversa de vínculo com Sasuke quando ele estiver disponível.
- O fim da investigação oferece treino de uma técnica de Katon no posto de jutsus. Praticar custa chakra e uma ação ou treino extra. A técnica funciona a média distância, dissipa uma cópia ao ser executada e tenta acertar o rival.
- **Verificação automatizada.** 240 testes, TypeScript e build offline. Casos novos cobrem bloqueio pelo estado narrativo, pistas em ordem livre, resposta incorreta, escolhas persistentes, prêmio único e os custos e efeitos da técnica.
- **Verificação no Chrome.** Com um save da v0.5.50, foram verificados a recusa da oferta, o atlas, as aproximações pelo teclado, a coleta e a recarga. A tentativa errada preservou as pistas. A decisão adiada pôde ser retomada e apareceu no arquivo após a entrega. O Katon foi aprendido na prova cancelável e usado em duelo após recarregar.

### v0.5.52 — A ronda do ponto cego

- A ronda opcional começa com Hinata no Campo de Treino à tarde, depois da prática do Byakugan de campo e da conclusão da formação Genin. Os postos das duas pontes da Floresta de Konoha aparecem no atlas e podem ser examinados em qualquer ordem.
- As duas leituras têm exercícios distintos e registram as descobertas no Diário. Cada tentativa completa custa 5 CH. É possível cancelar, repetir e retomar depois de uma escolta. A entrega rende XP, ryō e vínculo com Hinata.
- A ronda abre o treino opcional das Duas Palmas com Neji. A técnica exige combate corpo a corpo e tem animação própria. Um acerto sem defesa drena até 4 CH e interrompe a concentração até o fim da rodada seguinte.
- **Verificação automatizada.** 245 testes, TypeScript e build offline. A suíte verifica o acesso às três interações pelas trilhas, a suspensão durante a escolta, a compatibilidade de save, os custos, a recompensa única e o efeito em combate. A IA adapta a ação de concentração enquanto o bloqueio estiver em vigor e conserva as demais ações previstas.
- **Verificação no Chrome.** Um save de teste da v0.5.51 foi posicionado perto dos pontos da missão para verificar os diálogos, os marcadores do atlas, o cancelamento da leitura, os dois exercícios, as notas do Diário, a recarga, a recuperação de uma tentativa errada, a entrega e o treino com Neji. A técnica permaneceu disponível depois de recarregar. Em duelo com Neji, a interface registrou o acerto das Duas Palmas e a duração do bloqueio.

### v0.5.53 — O fecho da margem

- Aki oferece uma investigação opcional aos Uzumaki que concluíram a formação Genin e aprenderam o Selo de Dissipação. A trilha liga o arquivo da Torre a uma inscrição e um cofre na Floresta de Konoha.
- O Diário registra a inscrição. O atlas mostra a interação disponível. A tentativa de selamento exige identificar a aplicação correta e passar por uma sequência de quatro selos. Uma tentativa completa custa 6 CH e pode ser refeita. Cancelar preserva chakra e ações. O cofre permanece revelado depois de recarregar.
- A entrega única devolve um registro ao arquivo da Torre, dá 65 XP e 55 ryō e treina Fūinjutsu e o domínio do Selo de Dissipação. A missão suspende os pontos da floresta durante a escolta e a emergência.
- **Verificação automatizada.** 247 testes, TypeScript e build offline. A suíte cobre acesso pelas trilhas, restrições de clã e progresso, custo, ordem das interações, pausa, recarga e entrega única.
- **Verificação no Chrome.** Com um save de teste da v0.5.52 posicionado perto das interações, foram verificados o treino original com Aki, o adiamento da oferta, o atlas, o Diário, o cancelamento, a tentativa incorreta, a abertura do cofre, a recarga e a consulta do caderno no arquivo após a entrega. Os ganhos foram conferidos no save.

### v0.5.54 — Entre as sombras da ponte

- Shikamaru oferece um reconhecimento opcional aos Nara no Campo de Treino à tarde, após a formação Genin e o aprendizado da Sombra de Imitação. As anotações e os pontos disponíveis ficam no Diário e no atlas.
- Na ponte norte da Floresta de Konoha, o jogador escolhe uma cabeceira, acompanha a travessia passo a passo e decide quando lançar a sombra. O alcance depende da posição. A cobertura do pilar protege a abordagem. Observar e cancelar preservam recursos. Cada lançamento custa 7 CH, inclusive quando falha.
- O relato a Shikamaru considera a posição usada, rende 70 XP e 55 ryō uma única vez, melhora o vínculo e dá domínio da técnica. A escolta de Iori e a emergência da vila suspendem o acesso, preservando o progresso.
- **Verificação automatizada.** 252 testes, TypeScript e build offline. A suíte verifica disponibilidade do instrutor na rotina, acesso às três interações, alcance nas duas cabeceiras, cobertura, observação com pouco chakra, pausa, save, domínio e recompensa única.
- **Verificação no Chrome.** Com um save de teste da v0.5.53 posicionado perto das interações, foram verificados a aula com Shikamaru, o atlas, o Diário, os comandos pelo teclado e mouse, a observação com pouco chakra, o cancelamento, a falha em área descoberta, a imobilização na outra cabeceira e a entrega após recarregar. Os ganhos e o vínculo foram conferidos no save.
- **Dependências para residências de clã.** Confirmar a ida e a volta pelas colisões do mapa, a presença do instrutor na agenda e durante a campanha, o treino pela interação normal, a visibilidade no atlas e a recarga de saves antigos antes de habilitar cada local.

### v0.5.55 — Dojô Hyūga

- O pátio fica na Rua da Academia, a leste da Torre do Hokage. O acesso abre após o início da vida Genin. A placa lilás marca a entrada, o atlas liga as duas áreas e o caminho de pedras leva de volta à rua.
- Neji e Hinata têm presença pela manhã, respeitando expedições e emergências. O quadro informa os horários. À tarde, os treinos e as conversas do Campo de Treino seguem pela agenda existente.
- A prática exige uma técnica de Jūken aprendida. O jogador memoriza duas sequências no alvo de madeira e precisa acertar três palmas. Cada tentativa completa custa 6 CH e 4 RES. Uma conclusão por dia melhora o domínio, Taijutsu e Percepção. Cancelar preserva recursos.
- **Verificação automatizada.** 256 testes, TypeScript e build offline. A suíte cobre o caminho interno e a saída pelas colisões do jogo, a disponibilidade de Neji, a agenda do Campo, a execução da prova, os custos, a recarga e o limite diário.
- **Verificação no Chrome.** Com um save de teste da v0.5.54 na Rua da Academia, percorri a entrada, o tatami e a saída pelo teclado. Conferi o atlas, os diálogos com Neji, o cancelamento, a falha recuperável, o ganho de domínio e o limite diário após recarregar dentro do dojô. As capturas foram feitas nessa versão.

### v0.5.56 — Kaiten

- Neji oferece o treino defensivo no Dojô Hyūga pela manhã após o aprendizado das Duas Palmas. A prova exige 60% de domínio da Palma do Jūken, 45% das Duas Palmas, Taijutsu 7, Percepção 6, Controle de chakra 7 e Resistência 5. A aba Técnicas apresenta os requisitos.
- O jogador prepara cada arremesso e gira quando o saco entra na faixa dourada. São necessários três desvios em quatro. Cada tentativa completa custa 8 CH e 5 RES. Cancelar preserva recursos. A falha permite tentar novamente. A aprovação compartilha o limite diário do tatami e dá acesso à prática de Kaiten.
- No combate, Kaiten custa 10 CH e 5 RES e entra antes dos ataques. Absorve parte do primeiro golpe direto válido daquela rodada. A capacidade física cresce com o domínio e é reduzida pela metade contra ninjutsu. Um bloqueio total de golpe corpo a corpo afasta o rival. Genjutsu atravessa a rotação.
- **Verificação automatizada.** 262 testes, TypeScript e build offline. A suíte cobre preparação, sequência defensiva, requisitos, custo da tentativa, duração, prioridade, arremessos, dano excedente, genjutsu, efeito de afastamento e save.
- **Verificação no Chrome.** Com um save de teste da v0.5.55, passei pelo cancelamento, falha, aprovação e recarga no dojô. Em duelo com Tenten, houve absorção de dano, exibição da rotação de chakra e retorno ao Campo sem exceções de navegador.

### v0.5.57 — Circuito da expansão

- Chōji oferece a prática no Campo de Treino à tarde. Exige 50% de domínio do Impacto de Expansão, Força 7, Resistência 6 e Controle de chakra 5. Cada tentativa completa custa 1 ação, 4 CH e 8 RES.
- O circuito tem seis trechos e quatro fardos. O jogador precisa derrubar três, escolhendo quando gastar fôlego para rolar e quando recuperar o ar. As curvas consomem fôlego sem derrubar alvos. Cancelar mantém recursos e ações.
- A aprovação ensina Tanque Humano e melhora o vínculo com Chōji. Em combate, custa 6 CH e 10 RES, exige distância média e aproxima com um acerto limpo. Com ao menos 8 RES após o custo, ganha 5 de potência. O menu indica o impulso disponível.
- **Verificação automatizada.** 268 testes, TypeScript e build offline. A suíte cobre mais de uma solução do circuito, falta de fôlego, requisitos, reação da guarda, custo, aproximação e diferença de dano com impulso.
- **Verificação no Chrome.** Um save da v0.5.56 foi usado para testar o circuito com Chōji, o cancelamento, a falta de fôlego, a falha recuperável, o aprendizado e a recarga. Em duelo com Tenten, o menu mostrou o bônus disponível e a técnica acertou com impulso, exibiu a animação e reduziu a distância.

### v0.5.58 — A pausa no sinal

- Ino oferece a investigação no Campo de Treino à tarde, após a formação Genin e o aprendizado do Pulso Mental. O atlas e o Diário acompanham os pontos de escuta e aviso.
- O jogador compara os canais em quatro escutas. Na posição coberta, precisa memorizar a primeira sequência. Na clareira, pode comparar as duas leituras, com a perda de até 4 RES em caso de falha. Uma tentativa completa custa 8 CH. Cancelar preserva os recursos.
- Depois de obter a informação, o jogador pode transmitir um aviso por 4 CH para reforçar a confiança de Ino ou registrar o chamado no abrigo para ganhar reputação e deixar um relato consultável na Torre. A entrega a Ino dá a recompensa e treino de domínio uma vez. O progresso persiste após recarregar.
- **Verificação automatizada.** 272 testes, TypeScript e build offline. Foram verificados acesso aos pontos pelas trilhas, bloqueios de clã e campanha, suspensão, regras das duas posições, custos, rotas, recarga e recompensas.
- **Verificação no Chrome.** Usei um save da v0.5.57 posicionado perto dos pontos de interação. Testei a oferta com Ino, as duas formas de escuta, o cancelamento, uma falha recuperável, o Diário e o atlas. Recarreguei a escuta confirmada para testar as duas rotas. Os efeitos no vínculo e na reputação ficaram no save, e o registro escrito pôde ser consultado com Aki na Torre.

### v0.5.59 — Por baixo das folhas

- Shino oferece a missão no Campo de Treino à tarde, após a formação Genin e o aprendizado da Colônia de Drenagem. Cada envio pelas trilhas da Floresta de Konoha custa 3 CH e compromete uma porção da colônia até o recolhimento.
- A pedra de retorno reúne os batedores e revela as descobertas no Diário. O jogador pode confirmar uma saída reconhecida ou investigar as duas antes de escolher. A saída que exige preparo custa 4 RES. A leitura varia com a campanha.
- O combate usa apenas as porções que ficaram com o jogador. Concentrar reagrupa somente as porções disponíveis no duelo. Recolher os batedores na floresta restaura a capacidade inteira nos duelos seguintes.
- A entrega dá XP, ryō, vínculo e domínio uma única vez. A missão preserva o progresso durante a escolta e a emergência.
- **Verificação automatizada.** 277 testes, TypeScript e build offline. Foram verificados as trilhas, o envio, o recolhimento, a recarga, custos de rota, recompensa e capacidade da colônia em combate.
- **Verificação no Chrome.** Um save da v0.5.58 foi posicionado nos pontos de interação para testar o envio, a recarga e dois duelos com capacidades diferentes. Também conferi o recolhimento, as anotações, o custo da passagem escolhida e a entrega única.

### v0.5.60 — Rastro de cânfora

- Kiba oferece a patrulha à tarde no Campo de Treino após a formação Genin e o treino de Investida em Dupla. O cão acompanha o jogador na Floresta de Konoha e ajuda a interpretar as marcas que ficaram antes e depois da chuva.
- O Diário guarda as duas leituras e o atlas orienta as buscas pelas margens. A margem incorreta permite tentar de novo. O jogador pode recuperar a bolsa em dupla por 4 RES para ganhar até 6 pontos de vínculo ou sinalizar o local para a guarda e ganhar 1 de reputação na entrega.
- Entregar a Kiba concede 65 XP, 50 ryō, domínio da Investida em Dupla e vínculo com Kiba uma única vez. O progresso fica no save e a patrulha pausa durante a emergência e a escolta de Iori. O duelo mostra o vínculo com o companheiro.
- **Verificação automatizada.** 280 testes, TypeScript e build offline. Foram verificados a elegibilidade, a suspensão, o acesso aos pontos pela trilha, os dois desfechos, a recarga e a entrega única.
- **Verificação no Chrome.** Usei um save da v0.5.59 para testar a oferta, a caminhada com o cão, o cancelamento, os rastros, o Diário e a margem incorreta. Recarreguei o save perto dos pontos de interação e conferi as duas entregas e a Investida em Dupla em duelo, com o vínculo persistido.

### v0.5.61 — Remédios para o abrigo

- Kaede oferece a entrega no Hospital para Genin que aprenderam o Segundo Fôlego. A caixa de remédios custa 5 RES para levantar. O jogador escolhe uma ponte, atravessa a pé, confere a carga do outro lado e deixa a caixa na mesa da ronda.
- O Segundo Fôlego custa 8 CH e pode ser usado uma vez na entrega, antes da travessia. A recuperação segue o domínio da técnica e o limite de RES do jogador. O uso em duelo tem um limite próprio.
- A travessia norte custa 9 RES e dá 1 de reputação na entrega. A sul custa 5 RES e rende uma compressa. O recibo entregue a Kaede concede 65 XP, 55 ryō e domínio da técnica uma única vez. O save preserva o trecho e a entrega pausa quando a guarda fecha a trilha ou durante a escolta de Iori.
- **Verificação automatizada.** 284 testes, TypeScript e build offline. Foram verificados acesso às interações, ambas as rotas, custos, limite da técnica, suspensão, recarga e entrega única.
- **Verificação no Chrome.** Com um save da v0.5.60, testei a oferta, cancelamento, coleta, Diário, uso do Segundo Fôlego com RES insuficiente para a rota norte e persistência do limite após recarregar. Percorri as duas pontes no teclado, entreguei os recibos e confirmei que o Segundo Fôlego continuou disponível no primeiro uso de um duelo.

### v0.5.62 — Sinal entre as margens

- Asuma oferece a missão no Campo de Treino à tarde depois da formação Genin e do aprendizado da Brasa de Cobertura. O jogador lê a fita de vento na Floresta de Konoha e escolhe um dos dois braseiros.
- Um sinal custa 9 CH. O braseiro com vento favorável transmite direto. No outro, o jogador pode gastar mais 4 RES para levantar o anteparo. Se tentar sem o anteparo contra o vento, a fumaça se dispersa e a ronda segue aguardando. A leitura permanece no Diário.
- O sinal bem-sucedido acende a lanterna de resposta após a ponte norte. Conferir a lanterna permite entregar o relatório, que concede 70 XP, 55 ryō, domínio da técnica e vínculo com Asuma uma única vez. O progresso fica no save e a missão pausa durante o fechamento da trilha ou a escolta.
- **Verificação automatizada.** 288 testes, TypeScript e build offline. Foram verificados os pontos acessíveis pela trilha, os dois regimes de vento, a tentativa dispersa, o anteparo, a resposta, a recarga e a recompensa única.
- **Verificação no Chrome.** Usei um save da v0.5.61 para testar a oferta com Asuma, o cancelamento, a leitura do Diário, uma tentativa dispersa e os dois métodos de sinalização. Depois de recarregar, caminhei até a lanterna, entreguei os relatos e usei a Brasa de Cobertura em duelo.

### v0.5.63 — O cilindro da cheia

- Aki oferece a missão na Torre do Hokage para Genin Hōzuki que aprenderam a Hidratação Parcial. Aceitar libera a passagem da cisterna no atlas. A descoberta pela missão da reserva da patrulha continua disponível.
- A Hidratação Parcial custa 8 CH e alcança o trinco pela fresta com a galeria ainda alagada. Pela rota alternativa, o jogador aciona a comporta e o volante, atravessa os degraus e retira o mesmo cilindro pelo nicho sem gastar chakra. Ambas as rotas preservam o cilindro e o estado da cisterna ao salvar.
- O Diário registra os sinais do lacre para a conversa com Aki. Uma leitura incorreta pode ser revista. A entrega paga uma única vez 75 XP, 55 ryō, 1 de reputação e treino de domínio da técnica. O laudo fica disponível no arquivo da Torre.
- **Verificação automatizada.** 291 testes, TypeScript e build offline. Foram verificados a autorização, as coordenadas, os custos, as duas rotas, o bloqueio durante a escolta, a recarga e a recompensa única.
- **Verificação no Chrome.** Usei um save da v0.5.62 para conferir a oferta, a passagem no atlas, a caminhada até a fresta e o acesso pelo nicho após esvaziar a cisterna. Também conferi a falta de chakra, uma resposta incorreta a Aki, a entrega única após recarregar, o laudo no arquivo e a técnica em duelo.

### v0.5.64 — A maca da ronda

- Kaede oferece a busca no Hospital para Genin Kaguya que aprenderam a Espora Óssea. A maca ficou presa perto da ponte sul da Floresta de Konoha.
- Usar a espora para soltar a maca custa 4 PV e 5 RES. O personagem precisa terminar com pelo menos 1 PV. Quem quiser poupar o braço pode examinar o suporte e buscar uma cunha e uma corda em pontos diferentes da floresta. Essa rota pode ser concluída mesmo com pouco PV ou sem fôlego.
- O atlas marca os pontos disponíveis e o Diário acompanha a coleta. O save guarda as ferramentas e o método escolhido. A missão pausa quando a trilha está fechada ou durante a escolta de Iori.
- Entregar a maca concede 70 XP, 55 ryō e uma compressa de Kaede uma única vez. O uso em campo dá mais domínio da Espora Óssea do que a revisão da técnica depois de usar ferramentas.
- **Verificação automatizada.** 294 testes, TypeScript e build offline. Foram verificados os acessos pela trilha, o limite de PV e fôlego, a coleta persistente, a suspensão, as duas rotas e a recompensa única.
- **Verificação no Chrome.** Usei um save da v0.5.63 para conferir a oferta, a chegada à maca, o cancelamento, o limite da Espora Óssea e a alternativa sem fôlego. Recarreguei entre as coletas, voltei a Kaede com as duas rotas e usei a compressa recebida. A técnica também foi usada em duelo.

### v0.5.65 — Dicas do clã

- Ficha e Técnicas têm o atalho **Dicas do clã** para o topo do Diário. O guia consulta o clã, a formação Genin, as técnicas, o domínio e a agenda para mostrar o próximo treino ou a próxima missão. O caderno Yuki e os exercícios sem missão de campo ganham indicação própria. Sem clã, o guia orienta a consultar Daizen pelas missões de Konoha.
- **Ver no mapa** abre a área correspondente e marca o ponto de encontro quando conhecido. Ao aceitar uma missão, o Diário atualiza o destino conforme o passo atual. Anotações e pistas já descobertas ficam junto ao guia. O título de uma missão só aparece depois do desbloqueio.
- **Verificação automatizada.** 308 testes, TypeScript e build offline. Os testes conferem as 11 ofertas de campo disponíveis e os próximos passos dos demais perfis, o horário dos mentores, os requisitos e o destino após aceitar uma missão ou recarregar um save.
- **Verificação no Chrome.** Testei o atalho e a abertura do atlas pelo teclado, o marcador de Kaede, a troca de destino após aceitar a missão Kaguya, a Pedra de meditação dos Yuki, a agenda de Shikamaru e a orientação para personagem sem clã. Conferi o guia em 1280×720, 2560×1080 e 390×844.

### v0.5.66 — O eco na trilha

- Kurenai oferece a investigação à tarde no Campo de Treino para Genin Kurama que aprenderam o Véu dos Sentidos. Dicas do clã marca a mentora antes de aceitar, a floresta durante a busca e o Campo de Treino na entrega.
- Cada aplicação do Véu dos Sentidos custa 7 CH e registra um detalhe no Diário. O jogador compara as observações antes de conferir uma das três estacas. A combinação varia por campanha. Escolher um eco falso permite rever as pistas sem perder recursos.
- Voltar com a sineta concede uma única vez 75 XP, 55 ryō, domínio da técnica e vínculo com Kurenai. As escutas persistem ao recarregar e a investigação aguarda a reabertura da trilha durante a escolta.
- **Verificação automatizada.** 313 testes, TypeScript e build offline. Os testes cobrem a agenda e os alvos do guia, os pontos alcançáveis, os três possíveis resultados, o custo das escutas, a suspensão, a recarga e a recompensa única.
- **Verificação no Chrome.** Com um save da v0.5.65, conferi a oferta e seu cancelamento, os destinos no guia, a falta de chakra, as duas escutas, a recarga, a escolha incorreta e a entrega única. Usei o Véu dos Sentidos em duelo e confirmei que Asuma ainda oferece a missão Sarutobi.

### v0.5.67 — A curva de volta

- Tenten oferece a prática à tarde para Genin Fūma que aprenderam a Shuriken de Retorno. O guia aponta para o Campo de Treino ou para a clareira da floresta, conforme a agenda dela.
- A prova tem dois anéis em alturas diferentes. O jogador escolhe a curva do lançamento e a faixa para receber a arma. Cada lançamento custa uma shuriken e 5 RES. Receber a arma devolve a munição e libera o próximo objetivo. Se cair, o atlas marca onde recolhê-la.
- Cancelar antes do lançamento preserva os recursos. Faltas e interrupções depois do lançamento ficam registradas no save. A missão aguarda a reabertura da trilha durante a escolta.
- O relato dos dois anéis concede uma única vez 75 XP, 55 ryō, domínio da Shuriken de Retorno e vínculo com Tenten.
- **Verificação automatizada.** 317 testes, TypeScript e build offline. Foram verificados os arcos, os pontos alcançáveis, a agenda, os custos, a recarga, a suspensão, o recolhimento sem duplicar munição e a recompensa única.
- **Verificação no Chrome.** Com um save da v0.5.66, conferi o marcador de Tenten, a falta de munição, os cancelamentos antes e depois do lançamento e a recuperação após recarregar. Completei os dois anéis, relatei a Tenten na floresta e usei a Shuriken de Retorno em duelo.

### v0.5.68 — O lacre da expedição

- Aki oferece a investigação para Genin Chinoike que aprenderam o Olhar Escarlate. O guia destaca o livro na ala direita da Torre. Copiar a descrição revela no Diário como distinguir a chapa original da réplica de treino.
- Na floresta, cada reforço intacto custa 4 RES para enfraquecer. Só então o Olhar Escarlate pode ler o interior por 9 CH. As chapas enfraquecidas e as réplicas reconhecidas persistem no save. A investigação pausa com a trilha fechada ou durante a escolta.
- A entrega concede uma única vez 75 XP, 60 ryō, 1 de reputação e domínio da técnica. A folha de rota fica consultável no arquivo da Torre.
- **Verificação automatizada.** 321 testes, TypeScript e build offline. Foram verificados os dois possíveis originais, o guia, a ordem dos passos, os custos, as coordenadas da floresta, a recarga, a suspensão e a recompensa única.
- **Verificação no Chrome.** Com um save da v0.5.67, confirmei os destinos no guia, caminhei até o livro, comparei os lacres e conferi os custos e a persistência do reforço ao recarregar. Entreguei a folha uma única vez, consultei o arquivo e usei o Olhar Escarlate após baixar os PV da rival no duelo.

### v0.5.69 — A marca da cheia

- Depois de aprender os Estilhaços de Gelo, o Genin Yuki pode aceitar a tarefa no caderno da família, na Pedra de meditação. O guia indica a ponte norte da floresta e acompanha a volta.
- Formar a base custa 11 CH. O jogador pode firmá-la com a Guarda Cristalina por mais 8 CH ou buscar as amarras da ronda e usá-las por 5 RES. O gelo só se torna caminhável depois do reforço.
- A régua fica sobre o trecho de gelo. A passagem continua firme depois da leitura e ao recarregar, permitindo voltar à ponte. O registro no caderno encerra a missão e paga uma vez 80 XP, 55 ryō e domínio dos Estilhaços. Quem usou a Guarda Cristalina ganha domínio também nela.
- **Verificação automatizada.** 325 testes, TypeScript e build offline. A suíte verifica a conexão da plataforma com o piso original, a permanência após recarregar, as duas formas de sustentar o gelo, os custos, a suspensão e a entrega única.
- **Verificação no Chrome.** Com um save da v0.5.68, conferi o guia, o limite da ponte antes de criar a passagem e os dois reforços. Caminhei até a régua, recarreguei sobre o gelo e voltei à ponte. Testei o registro único e a disponibilidade do treino da Guarda Cristalina depois de concluir pela rota das amarras.

### v0.5.70 — A trilha do abastecimento

- Depois de aprender o Tanque Humano, o Genin Akimichi pode aceitar a missão com Chōji à tarde no Campo de Treino. O Diário marca o tronco, o calço se o jogador decidir buscá-lo, a carroça e a entrega.
- O tronco bloqueia a aproximação da ponte sul durante a missão. Usar o Tanque Humano custa 6 CH e 10 RES. O impulso sozinho exige que ainda sobrem 8 RES. Buscar o calço remove essa exigência. A ponte norte continua acessível e a colisão do tronco fica suspensa durante a escolta de Iori.
- O jogador atravessa para conferir a carga e volta a Chōji. A entrega dá uma vez 80 XP, 60 ryō, um onigiri, domínio do Tanque Humano e vínculo com Chōji.
- **Verificação automatizada.** 332 testes, TypeScript e build offline. A suíte confere a cobertura do guia para os 16 clãs, o acesso pela ponte norte durante a missão, os custos e a entrega uma única vez.
- **Verificação no Chrome.** Com um save da v0.5.69, confirmei o bloqueio caminhando, os marcadores do mapa e as duas soluções. Recarreguei depois de mover o tronco, atravessei a ponte sul a pé e conferi a entrega a Chōji.

### v0.5.71 — Ordens da vila e mentoria de taijutsu

- O Diário de quem joga sem clã indica Daizen para as ordens Rank D e mostra quando a equipe pode aceitar, retomar ou entregar. Quando Aki oferece a busca na floresta, o Diário aponta para a recepção e passa a acompanhar a investigação, a escolta e o relatório.
- O mesmo guia indica o treino de Rock Lee, o condicionamento com Guy e a prova do Passo de Contraguarda. Mostra os requisitos de vínculo e atributos conforme a etapa, além do horário e da necessidade de uma ação de treino.
- A carroça Akimichi foi afastada da área de interação de Sabi. Quando a busca de Iori chega ao encontro na trilha sul, a missão Akimichi pausa e libera a passagem até terminar a escolta. Depois, volta ao mesmo ponto.
- A revisão encontrou pagamentos-base de 55 a 80 XP e de 50 a 60 ryō nas missões de clã, com ganhos próprios de domínio, vínculos ou itens. O resgate público mantém 90 XP, 80 ryō e o pergaminho de rastreio tanto para personagens de clã quanto para os sem clã. Aki informa o pagamento antes da aceitação, e a escolha entre confronto e distração preserva o valor do resgate.
- **Verificação automatizada.** 337 testes, TypeScript e build offline. Foram conferidos os gatilhos do guia, a ordem adiada e pausada, a mentoria até aprender a técnica, a sobreposição das missões e o pagamento único por dois perfis e métodos.
- **Verificação no Chrome.** Em saves da v0.5.70, conferi o atlas, resolvi o resgate por distração, entreguei o relatório e passei na prova de Guy. No perfil Akimichi, confirmei a passagem livre durante o encontro de Sabi, a retomada da missão após a escolta e a travessia após remover o tronco pelas duas rotas.

### v0.5.72 — Revisão da versão jogável

- Interações próximas na floresta respeitam a distância entre os pontos. A carroça Akimichi e a coleta de cedro podem ser usadas na mesma visita.
- No atlas, a passagem continua navegável quando também é o objetivo. Isso corrige o acesso ao mapa da sala pelo marcador da Academia na manhã de aula.
- O save registra a leitura da introdução do primeiro dia. Se o jogador sair durante a introdução, pode lê-la na volta.
- O README aponta para o HTML offline atual. O histórico mantém as notas das versões antigas presentes no texto e os links dos arquivos disponíveis.
- **Verificação automatizada.** 337 testes, TypeScript, build offline e verificação de links da documentação. A suíte cobre os arcos, a graduação e a repescagem, missões de clã, combate, navegação e saves.
- **Verificação no Chrome.** Reproduzi a disputa entre interações e a perda do clique no atlas na v0.5.71 e conferi as correções na v0.5.72. Testei criação e retomada de jornada, importação de save anterior, exportação, cancelamento e confirmação da exclusão. Também conferi as duas soluções Akimichi e a missão de Iori com o treino de Guy em um perfil sem clã.

### v0.5.73 — Residência Hyūga

- A varanda é acessível a Genin pela ala leste do Dojô Hyūga. Sayo explica como visitar a sala da família. Moradores entram diretamente. Visitantes desbloqueiam a sala com 8 de confiança com Hinata ou Neji.
- O exercício **Passos no assoalho** treina Percepção e Controle de chakra de manhã ou à tarde. Uma tentativa completa custa 4 CH e 4 RES. Um sucesso por dia fica no save. O caderno da família é exclusivo para moradores. A instrução de Jūken e Kaiten continua no tatami central.
- O Diário tem a indicação da residência e o atlas destaca Sayo ou as faixas do assoalho de acordo com o acesso. O anexo foi desenhado em código com a paleta de pedra, madeira e papel do dojô existente.
- **Verificação automatizada.** 341 testes, TypeScript e build offline. Foram conferidos o corredor com a porta aberta e fechada, a volta à rua, as permissões de moradores e convidados, o encerramento durante a invasão, os custos e o limite diário.
- **Verificação no Chrome.** Com um save da v0.5.72, caminhei até Sayo, confirmei o bloqueio sem convite e entrei como convidado. Testei o cancelamento e a conclusão da prova, o limite diário após recarregar, a leitura do caderno como morador, o alvo central e a saída para a rua.

### v0.5.74 — Bosque dos Cervos

- A clareira da Floresta de Konoha tem um abrigo Nara, visitável por Genin. Ren oferece **A ronda dos cervos** aos Nara ou a quem tem 8 de confiança com Shikamaru. O abrigo, a corça e os marcos foram desenhados em código sobre o mapa existente.
- O jogador confere as pistas em dois pontos, compara as notas no Diário e marca a rota segura no próprio terreno. O cenário e as pistas sobrevivem à troca de dia ou recarga. Antes da entrega, a ronda pausa durante a escolta de Iori e volta ao mesmo ponto depois.
- A rota escolhida fica sinalizada na floresta. A entrega única dá 60 XP pela ronda, 45 ryō, treino de Inteligência e Percepção e vínculo com Shikamaru. A atividade tem progresso próprio e convive com **Entre as sombras da ponte**.
- **Verificação automatizada.** 344 testes, TypeScript e build offline. Foram cobertos o acesso por convite, as duas rotas, pistas e custos após recarregar, suspensão, recompensa única e as conexões pelas duas pontes.
- **Verificação no Chrome.** Com saves da v0.5.73, conferi a visita pública, percorri os dois cenários como convidado e morador, testei a escolha malsucedida e a entrega única. Também confirmei o marcador da missão anterior dos Nara e repeti a visita e o treino da Residência Hyūga.

### v0.5.75 — Floricultura Yamanaka

- A casa a leste da praça virou uma floricultura com fachada, vasos e mesa de arranjos desenhados em pixel art no código. Após as primeiras missões Genin, Ino atende pela manhã quando está livre na vila. À tarde, segue a agenda existente no Campo de Treino.
- Os Yamanaka e os visitantes com 8 de confiança com Ino escolhem uma encomenda para o Hospital ou o Memorial. O Diário guarda a ficha do pedido. Na mesa, é preciso escolher o maço e a proteção que atendem às condições do destino. A escolha e o arranjo sobrevivem à recarga e ao fechamento dos serviços.
- A entrega deixa as flores no destino e paga uma única vez 60 XP, 50 ryō e vínculo com Ino. O Hospital concede uma compressa de Kaede. O Memorial concede 1 de reputação. A missão **A pausa no sinal** tem progresso independente.
- **Verificação automatizada.** 348 testes, TypeScript e build offline. Foram verificados a agenda, os limites de acesso, a composição do arranjo, os destinos, a pausa durante o alarme e o pagamento único.
- **Verificação no Chrome.** Com saves da v0.5.74, visitei a loja, fiz as duas entregas, conferi o Hospital fechado, a recarga e as recompensas. Testei também a retomada de uma posição antiga junto à mesa e o atendimento de Ino para **A pausa no sinal** à tarde.

### v0.5.76 — Fachada da Floricultura Yamanaka

- Fachada original gerada com a casa do protagonista e o Ichiraku como referências de textura, perspectiva e materiais. O sprite transparente de 106 × 79 pixels tem telhas em relevo, madeira sombreada, vidros e floreiras. Os tons da mesa de arranjos acompanham a nova fachada.
- Para as próximas estruturas, usar a arte da Academia, da casa, do Ichiraku e do Hospital como referência e conferir a escala, a luz e a perspectiva no próprio mapa antes de fechar a arte.
- **Verificação.** 348 testes, TypeScript e build offline. No Chrome, conferi a fachada de manhã e à noite e refiz as entregas ao Hospital e ao Memorial com saves da v0.5.75.

### v0.5.77 — Pavilhão Akimichi

- O Campo de Treino tem um pavilhão de madeira e telha com arte original de 84 × 55 pixels, usando a casa do protagonista e a Floricultura Yamanaka como referência. A abertura na fileira de árvores deixa a fachada e a baliza visíveis a partir do caminho.
- Chōji orienta o **Circuito de carga** à tarde, após as primeiras missões Genin. Akimichi e visitantes com 8 de confiança podem levar um fardo pela baliza e pelo cavalete. O fardo leve treina Resistência. O reforçado exige Força 6 e treina Força e Resistência. O peso reduz a velocidade de caminhada e é visível no personagem.
- O objetivo e o Diário indicam o próximo ponto. A ação e a Resistência são cobradas na entrega, limitada a uma por dia. O jogador pode interromper sem gastar recursos. Sair do Campo devolve o fardo. Reabrir um save do mesmo dia mantém a carga e o próximo ponto.
- **Verificação automatizada.** 350 testes, TypeScript e build offline. Foram verificados o acesso, os custos, a ordem e a posição dos pontos, a retomada, a entrega única e a convivência com o aprendizado Akimichi.
- **Verificação no Chrome.** Com saves da v0.5.76, percorri o circuito leve a pé, retomei entre os marcos e concluí o reforçado com a última ação do dia. Conferi a recuperação de uma posição antiga, o cancelamento manual e na saída, o limite diário e as opções **Circuito da expansão** e **A trilha do abastecimento** com Chōji.

### v0.5.78 — Circuito transferido para o Pátio Akimichi

- O pavilhão e os dois pontos do circuito foram levados a um pátio próprio. A entrada sinalizada fica na travessa ao sul do Ichiraku e consta no atlas. O Diário mostra a entrada ou a próxima parada do circuito. O Campo de Treino recuperou a disposição anterior.
- Chōji supervisiona o circuito no pátio quando está livre na vila. Seus treinos e a trilha do abastecimento continuam disponíveis no Campo. Saves com carga ativa na v0.5.77 retomam o percurso no pátio, com a etapa, a ação e a Resistência preservadas.
- **Verificação.** 351 testes, TypeScript e build offline. No Chrome, percorri a travessa, entrei no pátio e concluí o treino passando pelos dois pontos a pé. Conferi o atlas, a recarga durante o circuito, a migração de um save anterior, a saída que devolve o fardo e a conversa com Chōji no Campo.

### v0.5.79 — Canil Inuzuka

- No fim da Rua da Academia, depois da floricultura, a placa com uma pata leva ao canil. O atlas liga as duas áreas. O abrigo de madeira tem telhas verde-oliva e sprite original de 108 × 70 pixels, gerado com o Pavilhão Akimichi e a Floricultura Yamanaka como referências. O PNG foi normalizado com transparência e escala de pixels inteiros.
- À tarde, depois das primeiras missões Genin, Kiba oferece a **Pista de faro** aos Inuzuka e a visitantes com 8 de confiança. O cão acompanha a caminhada e fareja o cesto e a caixa. O Diário conserva a descrição das amostras. Akamaru acompanha a pista quando o jogador ainda não tem um companheiro.
- A comparação correta custa 1 ação e 4 RES, treina Percepção e fortalece o vínculo com o companheiro próprio em 4. Há uma conclusão por dia. Uma resposta errada pode ser revista sem custo. Sair ou cancelar encerra a tentativa. Recarregar dentro do canil preserva a tentativa do mesmo dia. A patrulha **Rastro de cânfora** tem progresso independente.
- **Verificação.** 353 testes, TypeScript, build offline e análise da transparência do sprite. No Chrome, conferi a entrada pelo atlas e a pé, o percurso, a recarga com uma amostra lida, a resposta errada e a correta, os limites de confiança e de dia, o cancelamento e a volta à rua. No mesmo save, concluí **Rastro de cânfora** e entreguei o relato a Kiba. Também repeti o circuito Akimichi.

### v0.5.80 — Horto Aburame

- A placa azul com o besouro, antes da primeira bifurcação da Floresta de Konoha, leva ao horto. O atelier usa um sprite original de 112 × 72 pixels, gerado com o canil e a floricultura como referência para iluminação, escala, telhas e madeira. O pátio tem canteiros, dois anteparos e uma pedra de pouso.
- À tarde, após as primeiras missões Genin, Shino oferece **Voo de retorno** a Aburame e visitantes com 8 de confiança. A direção do vento muda com o dia. Escolha o anteparo, recolha os batedores e registre o voo. Se o vento devolver os insetos ao anteparo, recolha-os e tente de novo.
- Há uma conclusão diária. O relatório custa 1 ação e 3 CH, treina Inteligência e aumenta o domínio da Colônia de Drenagem para quem usa a colônia própria. As porções em reconhecimento na floresta continuam ocupadas. Cancelar ou sair encerra o treino sem cobrança. Recarregar no horto retoma o voo do mesmo dia.
- **Verificação.** 355 testes, TypeScript, build offline e controle de transparência do sprite. No Chrome, conferi a entrada a pé, o atlas, os dois anteparos, a retomada durante o voo, o limite de confiança, a saída e a conclusão de **Por baixo das folhas** depois do treino. Os testes cobrem também o bloqueio com todas as porções em reconhecimento.

### v0.5.81 — Sala dos Selos Uzumaki

- A porta com a espiral fica à esquerda da entrada da Torre do Hokage. Aki indica a sala e o atlas liga os dois espaços. A estante original de 188 × 72 pixels foi gerada com as artes da Torre e do Horto como referência. A sala usa madeira, tapetes estampados e lanternas próprias.
- **Selagem de conservação** fica disponível à tarde após as primeiras missões Genin. O jogador consulta a condição do papel, escolhe um molde, executa três selos na mesa e confere o trabalho na caixa. A entrega custa 1 ação e 3 CH e treina Fūinjutsu. O atributo aparece na ficha depois da visita.
- Entregar o caderno de **O fecho da margem** a Aki abre **Restauro da espiral**, com quatro selos, custo de 5 CH e progresso no Selo de Dissipação. Os dois exercícios compartilham o limite de uma conclusão por dia. Sair da sala encerra a tentativa sem cobrança. Recarregar dentro da sala retoma o traçado já registrado.
- **Verificação.** 357 testes, TypeScript, build offline e análise de transparência do sprite. No Chrome, percorri a Torre e a sala a pé, testei o molde errado, o cancelamento, a recarga e a aferição. Concluí **O fecho da margem** pelos diálogos e pelo minijogo e conferi que a entrega liberou o restauro no mesmo save.

### v0.5.82 — Pátio do Leque Uchiha

- A placa com o leque, a oeste do Ichiraku, liga a Rua da Academia ao pátio. A entrada abre após as primeiras missões Genin e fecha durante os alertas da guarda. A saída continua disponível. A casa de vigília tem sprite original de 126 × 82 pixels, gerado com a casa do protagonista e o Horto Aburame como referência para a projeção, a madeira e a iluminação.
- **A assinatura na margem** continua passando pelo Memorial, pela floresta e por Aki. A escolha de guardar o registro reservado ou publicar uma cópia sem nomes se reflete no painel do pátio. Depois da entrega, a mesa de vigília também ensina **Katon: Chama de Vigília**, mantendo a alternativa anterior no Campo de Treino.
- Depois de aprender a técnica, a **Ronda das três lanternas** usa uma sequência diária que pode ser consultada no Diário. As luzes aparecem conforme o jogador passa pelos pontos. Errar a ordem apaga os focos. Cancelar ou sair interrompe a tentativa sem cobrança. O registro da ronda custa 1 ação e 6 CH e treina Controle de chakra e o domínio da técnica.
- **Verificação.** 359 testes, TypeScript, build offline e análise de transparência do sprite. No Chrome, conferi o bloqueio e a reabertura, a ligação com o atlas, a investigação antiga, as duas formas de exibir o registro, o minijogo da técnica e a ronda com erro, recarga e recompensa.

### v0.5.83 — Anexo Senju

- A porta verde no corredor leste do Hospital de Konoha leva ao anexo quando o atendimento está aberto e as primeiras missões Genin foram concluídas. O atlas liga as duas salas. O armário original de 158 × 72 pixels foi gerado com o Hospital e a estante Uzumaki como referências para a madeira, a iluminação e a perspectiva.
- Na **Reposição da enfermaria**, o pedido alterna entre a roupa dos leitos e os kits do plantão. O Diário guarda a ficha. Escolha a prateleira e a embalagem, carregue o volume e entregue-o a Kaede. A entrega treina Resistência e custa 1 ação e 5 RES. O volume aparece nas mãos e reduz a velocidade da caminhada.
- O recibo de **Remédios para o abrigo** libera o pedido da reserva da ronda. A entrega reforça o domínio do Segundo Fôlego, concede uma compressa de Kaede e custa 1 ação e 8 RES. O Segundo Fôlego também pode ser usado na bancada uma vez por dia, com o custo de chakra da própria técnica.
- Há uma entrega diária entre os pedidos. Cancelar ou sair do Hospital encerra a preparação. Recarregar no anexo ou no Hospital mantém o pedido do mesmo dia, inclusive o volume já embalado.
- **Verificação.** 361 testes, TypeScript, build offline e análise da transparência do sprite. No Chrome, conferi o fechamento noturno, o atlas, a escolha de material e embalagem, a caminhada ao balcão, a recarga com o volume, a missão da floresta e a entrega da reserva.

### v0.5.84 — Posto Sarutobi

- A saída direita da Torre do Hokage leva ao terraço de vigilância após as primeiras missões Genin, enquanto a ronda estiver aberta. Aki indica o acesso e o atlas liga os espaços. A torre de vigia usa um sprite original de 84 × 104 pixels inspirado nas estruturas de madeira da vila.
- No **Turno de vigília**, consulte o mirante, repita o código de Ponto, Traço e Duplo na bancada e responda no braseiro. O turno básico custa 1 ação e 4 RES e treina Percepção. A resposta avançada tem quatro sinais, usa 9 CH e treina também o domínio da **Brasa de Cobertura** após a entrega de **Sinal entre as margens**.
- Os turnos compartilham uma conclusão diária. Sair do posto cancela a tentativa sem cobrança. Recarregar dentro do posto retoma a etapa registrada no mesmo dia.
- **Verificação.** 363 testes, TypeScript, build offline e análise de transparência do sprite. No Chrome, conferi a entrada e o alerta, a leitura do código, o erro, a recarga, a resposta no braseiro e o turno avançado depois de concluir a missão na floresta.

### v0.5.85 — Acessos e agendas dos clãs

- As oito entradas de clã consultam a mesma regra no mundo e no atlas. O marcador de porta fechada informa o motivo ao ser selecionado. Durante o alerta, o Pátio Akimichi, o Canil Inuzuka e o Horto Aburame também suspendem visitas. As visitas públicas a esses três locais continuam possíveis antes da graduação, e os exercícios têm seus próprios requisitos.
- Conferi as rotas de volta nas oito áreas. Todas permitem sair durante o fechamento. O Anexo Senju acompanha o plantão do Hospital, inclusive a extensão após o retorno de Tsunade.
- O Diário consulta os tutores no local sugerido e evita indicar Neji no dojô durante expedições. A Floricultura mostra quando Ino está ausente ou quando a bancada está fechada e conserva a encomenda para o próximo turno. A ronda de Ren conserva o horário diurno.
- **Verificação.** 372 testes, TypeScript e build offline. No Chrome, conferi as oito portas no atlas e no mundo durante um alerta, a entrada na reabertura, a saída a pé durante o fechamento e os horários do Anexo Senju e da bancada Yamanaka. Repeti o turno Sarutobi, a missão da floresta e o turno com Brasa no mesmo save de teste.

### v0.5.86 — Posto Fūma

- A placa da shuriken fica na margem leste da Floresta de Konoha. O posto abre após as primeiras missões Genin, conforme a guarda e a passagem da escolta. O atlas identifica a entrada, e a trilha de volta permanece livre. Os anteparos do Cedro e da Pedra têm cores, texturas e fundações próprias na mesma escala dos mapas da vila.
- À tarde, Tenten supervisiona a bancada quando está disponível. Ela continua com sua agenda do Campo e da clareira para **A curva de volta**. Fūma e visitantes com 8 de confiança podem usar o equipamento de treino da bancada.
- O circuito de madeira passa por dois alvos, usa 1 ação e 4 RES no registro e treina Bukijutsu. Entregar **A curva de volta** abre o circuito de retorno, que alterna a faixa dos alvos por dia e acrescenta uma terceira passada. Ele custa 7 RES e reforça o domínio da Shuriken de Retorno.
- O posto empresta os discos e recolhe os arremessos errados. Os dois circuitos compartilham uma conclusão por tarde. Interromper ou sair devolve o equipamento. A recarga no posto mantém a sequência e os acertos do mesmo dia.
- **Verificação.** 376 testes, TypeScript e build offline. No Chrome, conferi o atlas, a entrada, o alerta, o erro de arremesso, a recarga, o limite diário, os dois circuitos e a saída com cancelamento. Concluí **A curva de volta** no Campo e nas duas margens da floresta, entreguei o relato a Tenten e fiz o circuito avançado no mesmo save.

### v0.5.87 — Exercício de vazão Hōzuki

- O atlas marca a passagem da cisterna assim que a reserva da patrulha ou a investigação de Aki revela a entrada. Marca também o fechamento durante alertas e escoltas. O Diário leva à entrada antes da primeira visita e passa a indicar os pontos da cisterna depois da descoberta.
- A bancada e os canais de teste funcionam com a galeria alagada ou seca. Cada leitura exige escolher a largura do canal conforme o visor. O exercício de Percepção custa 1 ação e 3 RES ao registrar. Ele fica disponível à tarde após as primeiras missões Genin.
- Entregar **O cilindro da cheia** a Aki libera quatro leituras com pulsos de subida e recuo. O circuito treina Controle de chakra e domínio da **Hidratação Parcial** pelo custo de 8 CH e 1 ação. O efeito aquático aparece no uso pela fresta e ao registrar o circuito avançado.
- A recarga conserva a medição do mesmo dia. Interromper ou sair encerra sem cobrança. A ação e o recurso são debitados no registro único da tarde, e os dois modos compartilham esse limite. A comporta, o volante, o nicho, o registro e a saída continuam na rota original.
- **Verificação.** 379 testes, TypeScript e build offline. Testes cobrem as duas formas de recuperar o cilindro, a saída nos dois níveis da água, a medição e o custo do último turno. No Chrome, concluí a descoberta guiada, a medição alagada com erro e recarga, o cilindro pela fresta, a abertura da galeria e o registro do circuito avançado no mesmo save. Conferi também a saída a pé com o exercício aberto, sem consumo.

### v0.5.88 — Exercício da maca Kaguya

- A bancada fica na trilha sul da Floresta de Konoha. O jogador compara o peso nos dois lados da maca, escolhe os apoios e carrega a armação até o suporte a leste. O percurso fica inteiro na mesma margem, antes da ponte. A maca sai da bancada durante o transporte, aparece no personagem e reduz a velocidade da caminhada.
- O exercício com calços fica disponível à tarde após as primeiras missões Genin. Ele cobra 1 ação e 4 RES na entrega e treina Força. Após devolver a maca de **A maca da ronda** a Kaede, o exercício com **Espora Óssea** acrescenta um ajuste, usa 4 PV e 5 RES e desenvolve Taijutsu e domínio da técnica.
- O Diário aponta a bancada ou o suporte conforme o progresso. Ele também indica o suporte da missão original ou a próxima ferramenta. Errar um apoio permite tentar de novo. Interromper ou sair encerra o exercício sem débito. Recarregar na floresta preserva o transporte do mesmo dia. Os dois modos compartilham um registro diário.
- **Verificação.** 382 testes, TypeScript e build offline. O teste de percurso confirma que a rota permanece livre com o bloqueio da ponte. No Chrome, conferi o Diário, um erro sem gasto, a recarga durante o transporte, a entrega a pé, o alerta, o cancelamento na bancada e a saída para o Campo com a maca em transporte. Concluí **A maca da ronda** com Kaede e registrei a prática com a Espora no mesmo save.

### v0.5.89 — Pátio de resgate do abrigo

- A bancada e o suporte da maca de treino foram transferidos para um pátio de madeira em frente ao abrigo dos guardas, na margem leste da Floresta de Konoha. O deck se liga à entrada do abrigo e agrupa a maca, o suporte e os materiais da patrulha.
- O Diário, o atlas e as falas de Kaede e do abrigo apontam o novo endereço. Se um save da v0.5.88 estiver no meio do transporte, o objetivo passa a indicar o suporte do pátio, com a maca ainda em mãos.
- **Verificação.** 383 testes, TypeScript e build offline. No Chrome, percorri o pátio a pé, conferi os dois exercícios e repeti **A maca da ronda**. Testei o alerta, a recarga durante o transporte, a saída para o Campo e o marcador atualizado em um save da versão anterior.

### v0.5.90 — Sala de Resgate do Hospital

- O treino Kaguya foi transferido para a Sala de Resgate, atrás da porta à esquerda da recepção do Hospital de Konoha. A bancada e o suporte ficam em lados opostos de uma pista interna. O atlas e o Diário apontam para a sala.
- A floresta recuperou o piso, os caminhos e os pontos de interação anteriores ao pátio. O suporte da maca encalhada, a cunha, a corda e o relato a Kaede pertencem à missão original **A maca da ronda**.
- Saves antigos com o exercício em andamento mantêm o personagem no mapa salvo e guardam a etapa até a chegada à sala, no mesmo dia. O transporte só aparece dentro da sala. Sair pela porta da sala encerra o exercício sem débito.
- **Verificação.** 384 testes, TypeScript e build offline. No Chrome, conferi a retirada dos pontos de treino do atlas da floresta, a entrada pelo corredor oeste, os dois exercícios e a missão original no mesmo save. Também retomei um transporte da v0.5.89 no Hospital, conferi o cancelamento pela saída e testei o fechamento noturno.

### v0.5.91 — Sala dos Ecos Kurama

- A porta violeta à esquerda da recepção da Torre do Hokage leva à Sala dos Ecos. Aki e o Diário indicam a entrada. Kurenai acompanha o exercício à tarde quando está na vila e continua atendendo no Campo de Treino para **O eco na trilha**.
- Na **Escuta das sinetas**, o jogador compara os três toques e seus retornos. A sineta real conserva o ritmo e o timbre. É possível repetir a reprodução e conferir as mesmas pistas em texto e no visor. A série básica tem duas comparações, usa 1 ação e 3 RES e treina Percepção.
- Entregar a sineta de **O eco na trilha** abre o exercício de **Véu dos Sentidos**. Uma das ilusões conserva o ritmo e muda o timbre. São três comparações com custo de 7 CH e 1 ação, com treino de Genjutsu e domínio do Véu.
- Cada acerto é salvo no mesmo dia. Erros permitem tentar novamente. Os dois modos compartilham um registro diário. Sair da sala encerra a série e guarda o equipamento sem consumo.
- **Verificação.** 388 testes, TypeScript e build offline. No Chrome, conferi o alerta, o atlas, o percurso a pé, a reprodução, o erro, a recarga após um acerto e a saída sem cobrança. Concluí a missão da floresta com Kurenai e registrei o exercício avançado no mesmo save.

### v0.5.92 — Anexo das Chapas Chinoike

- A porta de bronze do lado leste da Sala dos Selos leva ao Anexo das Chapas. Aki, o Diário e o atlas indicam o caminho. O anexo reúne a mesa de impressão, o livro de cópias e as caixas do arquivo, fora da trilha da expedição.
- Na **Impressão das chapas**, gire as três peças até reproduzir as ranhuras e leve a cópia ao livro. O modo básico funciona à tarde após as primeiras missões Genin e treina Percepção por 1 ação e 3 RES.
- Entregar **O lacre da expedição** a Aki abre a leitura do verso com **Olhar Escarlate**. A impressão espelha Leste e Oeste. O registro usa 1 ação e 9 CH e treina Genjutsu e domínio da técnica.
- A impressão validada se mantém ao recarregar no mesmo dia. Errar permite refazer a cópia. Sair encerra a tentativa sem custo. A cobrança ocorre no registro diário.
- **Verificação.** 392 testes, TypeScript e build offline. No Chrome, conferi o acesso durante o alerta, o atlas, o trajeto pela Sala dos Selos, a cópia básica, o erro e a recarga. Concluí a expedição com Aki, registrei a cópia pelo verso no mesmo save e confirmei a saída sem cobrança.

### v0.5.93 — Câmara de Medições Yuki

- A Câmara de Medições fica atrás da porta azul-esverdeada no lado oeste da Sala dos Selos, na Torre do Hokage. Aki, o Diário e o atlas indicam o caminho.
- Na **Calibração da régua**, confira o nível da água, monte uma passarela no apoio indicado, cruze até a régua e volte ao livro. O apoio varia entre dias. A prática básica fica disponível à tarde após a Vida Genin, treina Percepção e custa 1 ação e 3 RES no registro.
- Completar **A marca da cheia** libera a passarela de gelo. O registro treina Controle de chakra e domínio dos Estilhaços de Gelo por 1 ação e 11 CH. Os dois modos compartilham um registro diário.
- A passarela e a leitura persistem no save no mesmo dia, inclusive na outra margem. Escolher o apoio errado permite tentar de novo. Interromper no livro ou sair pela porta sul encerra a prática sem débito.
- **Verificação.** 396 testes, TypeScript e build offline. No Chrome, percorri o acesso pela Torre, conferi o atlas e o alerta, errei um apoio, atravessei nos dois sentidos, recarreguei na outra margem e conferi os custos, a saída e o desbloqueio pela missão original.

### v0.5.94 — Revisão dos acessos e das dicas de clã

- As dicas do Diário destacam no atlas a entrada ou estação indicada. Quando a atividade fica em outro mapa, **Próxima passagem** mostra por onde começar a partir da posição atual. O destino indicado continua consultável no mapa.
- O atlas e o jogo usam as mesmas regras de bloqueio para a Torre, Hospital, Academia, matrícula e trilha da Floresta de Konoha durante o alerta. A rota ignora passagens fechadas e o atlas informa o motivo ao selecionar a entrada.
- Na vigília Uchiha, o Diário aponta a próxima lanterna da sequência. Na reposição Senju, aponta a prateleira do pedido, a bancada e a recepção conforme o progresso.
- **Verificação.** 398 testes, TypeScript e build offline. No Chrome, conferi o guia entre Campo, Rua, Torre, Sala dos Selos e Câmara, o foco por teclado e os bloqueios da floresta e do Hospital. Conferi o pedido Senju da v0.5.83, a maca Kaguya da v0.5.89 e a prática Yuki com madeira e gelo.

**Próxima prioridade.** Retomar o pacote de equipes e mentoria da Etapa 4 pelo primeiro treino em equipe, com teste em times diferentes e respeito à agenda dos colegas.

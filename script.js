let harry = {
    nome: "Harry",
    vida: 100,
    nivel: 1,
    equipamentos: {
        arma: 1,
        colete: 1,
        radio: 1
    }
}

function calcularForca(){
    return harry.equipamentos.arma + harry.equipamentos.colete + harry.equipamentos.radio
}

let fases = [
    {nome: "Delegacia Abandonada", dificuldade: 3},
    {nome: "Ruas Infectadas", dificuldade: 6},
    {nome: "Hospital", dificuldade: 9},
    {nome: "Metro Subterraneo", dificuldade: 12},
    {nome: "Zona Vermelha", dificuldade: 15}
]

let jogando = true

while(jogando){
    let opcao = prompt(`
        1 - Ver status
        2 - Melhorar equipamentos
        3 - Jogar fases
        4 - Sair
    `)

    switch(opcao){
        case "1":
            alert(`
                👮 HARRY - Policial
                Vida: ${harry.vida}
                Nivel: ${harry.nivel}
                Arma: nivel ${harry.equipamentos.arma}
                Colete: nivel ${harry.equipamentos.colete}
                Rádio: nivel ${harry.equipamentos.radio}
                Forca total: ${calcularForca()}
            `)
            break

        case "2":
            let equipamento = prompt(`
                Qual equipamento melhorar?
                1 - Arma
                2 - Colete
                3 - Rádio   
            `)
            switch(equipamento){
                case "1":
                    harry.equipamentos.arma += 1
                    break
                case "2":
                    harry.equipamentos.colete += 1
                    break
                case "3":
                    harry.equipamentos.radio += 1
                    break
            }
            break

        case "3":
            if(calcularForca() >= fases[harry.nivel - 1].dificuldade){
                if(harry.nivel === 1){
                    alert(`
                        📞 O rádio vibra.
                        
                        "Pai... sou eu. Estou no hospital.
                        Eles estão por todo lado mas não entram no meu quarto.
                        Não sei por quanto tempo consigo me esconder.
                        Por favor... vem me buscar."
                        
                        Harry olha para a rua. O sol ainda está alto.
                        Enquanto houver luz, há tempo.
                        Ele sai.
                    `)
                }
                if(harry.nivel === 2){
                    alert(`
                        🌆 O sol está quase desaparecendo.
                        
                        Harry avança pelas ruas em silêncio.
                        Ao longe, estalos. Ossos quebrando no escuro.
                        
                        Ele não corre — corrida faz barulho.
                        Cada passo calculado. Cada sombra, uma ameaça.
                        
                        O hospital está próximo.
                        Mas a noite está chegando mais rápido.
                    `)
                }
                if(harry.nivel === 3){
                    alert(`
                        🏥 O hospital está no escuro.
                        
                        Harry avança pelos corredores vazios.
                        O cheiro de sangue no ar. Estalos ao longe.
                        
                        Então ele a vê.
                        
                        Maggie. Viva. Escondida debaixo da cama.
                        
                        "Pai..."
                        
                        Ele a abraça sem fazer barulho.
                        Foi então que ela sussurrou:
                        
                        "Pai... eu preciso te contar uma coisa.
                        O câncer... já não há mais o que fazer.
                        Mas pai — eles não me atacam.
                        Nenhum deles chega perto de mim."
                        
                        Harry olha para ela sem entender.
                        Maggie segura a mão do pai.
                        
                        "Vai até a Zona Vermelha.
                        Usa o meu sangue.
                        Salva as pessoas."
                    `)
                }
                if(harry.nivel === 4){
                    alert(`
                        🚇 O metrô está morto.
                        
                        Sem luz. Sem som. Só escuridão.
                        
                        Harry desce os degraus com a amostra do sangue 
                        de Maggie no bolso.
                        
                        Ao fundo, estalos. Muitos.
                        Eles estão aqui embaixo.
                        Sem sol para detê-los.
                        
                        Harry respira fundo.
                        
                        Pensa em Maggie.
                        
                        E continua.
                    `)
                }
                if(harry.nivel === 5){
                    alert(`
                        ☣️ A Zona Vermelha.
                        
                        O cheiro é insuportável.
                        É aqui onde tudo começou.
                        
                        Harry encontra o laboratório destruído.
                        Equipamentos quebrados. Arquivos espalhados.
                        
                        Com mãos tremendo, ele sintetiza a cura
                        usando o sangue de Maggie.
                        
                        Funciona.
                        
                        Ele olha para o frasco na mão.
                        Pensa que vai voltar para ela.
                        
                        Mas no fundo... já sabe.
                    `)
                    alert(`
                        🏥 Harry chega ao hospital correndo.
                        
                        O quarto está silencioso.
                        
                        Maggie se foi.
                        
                        Ele senta ao lado dela. Segura a mão fria.
                        A cura no bolso. A cidade salva.
                        
                        E Harry... completamente sozinho.
                        
                        — FIM —
                    `)
                    jogando = false
                }
                harry.nivel += 1
            } else {
                harry.vida -= 10
                if(harry.vida <= 0){
                    alert(`
                        💀 Harry caiu.
                        
                        A dor de perder Maggie foi grande demais.
                        Ela o consumiu por dentro mais do que qualquer criatura.
                        
                        Ele tentou salvar a humanidade.
                        Ele tentou ser forte.
                        
                        Mas sem ela... não havia razão para continuar.
                        
                        A cura se perdeu com ele.
                        
                        — FIM —
                    `)
                    jogando = false
                } else {
                    alert(`
                        💀 Harry morreu.
                        E a humanidade junto com ele.
                    `)
                }
            }
            break

        case "4":
            jogando = false
            break
    }
}
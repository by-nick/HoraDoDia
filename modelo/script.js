function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var agora = new Date()
    var hora = agora.getHours()
    msg.innerHTML = `Agora são ${hora} horas`

    if (hora >= 0 && hora < 12){
        //bom dia
        img.src="imagens_dia/foto_manha_circle250.png"
        document.body.style.background = "#49604b"
    }else if (hora >= 12 && hora < 18){
        //boa tarde
         img.src="imagens_dia/foto_tarde_circle250.png"
         document.body.style.background = "#78365b"
    }else{
        //boa noite
         img.src="imagens_dia/foto_noite_circle250.png"
         document.body.style.background = "#1a222e"
    }
}
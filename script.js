function horario(){
    var agora = new Date();
    document.getElementById("data").textContent = agora.toLocaleDateString("pt-BR");
    document.getElementById("relogio").textContent = agora.toLocaleTimeString("pt-BR");
}
horario();
setInterval(horario,1000);

var visitas = 1;
try {
    visitas = Number(localStorage.getItem("visitas")) || 0;
    if(sessionStorage.getItem("visitou") == null){
        visitas = visitas + 1;
        localStorage.setItem("visitas",visitas);
        sessionStorage.setItem("visitou","sim");
    }
} catch (erro) {
    visitas = 1;
}
document.getElementById("contador").textContent = String(visitas).padStart(6,"0");
import { schedulesDay } from "./load.js"
import { scheduleCancel } from "../../services/schedule-cancel.js"

const periods = document.querySelectorAll(".period")

//Gera evento de click para ca lista (manhã, tarde e noite)
periods.forEach((period) => {
    //Captura o evento de click na lista
    period.addEventListener("click", async (event)=> {
        if(event.target.classList.contains("cancel-icon")){
            //Obtem a li pai do elemento cliclado 
            const item = event.target.closest("li")

            //Pega o id do agendamento para remover
            const {id} = item.dataset

            //Confirma que o id foi selecionado
            if(id){

                //Confirma se o utilizador quer remover
                const isConfirm = confirm("Tem acerteza que deseja cancelar o agendamento")

                if(isConfirm){
                    //Faz a requisição a API para cancelar
                    await scheduleCancel({id})

                    //Recarrega os agendamentos
                    schedulesDay()
                }
            }
        }
    })
})
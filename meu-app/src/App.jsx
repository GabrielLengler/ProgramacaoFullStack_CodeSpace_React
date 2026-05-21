import { useEffect, useState } from "react";

function App(){

  const [ endereco , setEndereco ] = useState( [] );
  const [ loading , setLoading ] = useState( true );
  const [ error , setError ] = useState("");

  useEffect( () => {
    fetch( "https://viacep.com.br/ws/91720160/json/" )
      .then( (response) => {
        if( !response.ok ){
            throw new Error("Erro ao consultar o CEP!");
        }
        return response.json();
      })
      .then( (dados) => {
        setEndereco( dados );
      })
      .catch( (err) => {
        setError( err.message );
      } )
      .finally( () => {
        setLoading( false );
      })

  }, [] );


  return(
    <div>
      <h1>Endereço do CEP 91720-160!!!</h1>
      { endereco.length == 0 ? ( <p> Nenhum endereço encontrado! </p>) : (
        <div>
          <p>Logradouro: {endereco.logradouro}</p>
          <p>Bairro: {endereco.bairro}</p>
        </div>
      ) }
    </div>
  )
}

export default App;
export function Locales() {
  return (
    <div className="pagina-locales" style={{ textAlign: 'center', padding: '20px' }}>
      <h2>Nuestros Locales</h2>
      <p>Aquí irían los locales si tuviera algunos... 😸</p>
      
      <div style={{ margin: '20px 0' }}>
        <img 
          src="https://i.redd.it/gohwgi2ysfbc1.gif" 
          alt="gif gato tonto" 
          style={{ maxWidth: '300px', borderRadius: '10px' }}
        />
      </div>

      <div>
        <audio controls autoPlay>
          <source src="/Musica/Look Outside OST - Beautiful But Wrong.mp3" type="audio/mpeg" />
          Tu navegador no soporta el elemento de audio.
        </audio>
      </div>
    </div>
  );
}
import { prisma } from '../lib/prisma';
import ClientBoard from './ClientBoard';

export const dynamic = 'force-dynamic'; 

export default async function Home() {
  const characters = await prisma.character.findMany();
  const battles = await prisma.battle.findMany({ orderBy: { id: 'desc' } });

  return (
    <main style={{ padding: '20px', color: 'white', minHeight: '100vh' }}>
      <style>{`
        @keyframes warPulse {
          0% { background-color: #121212; }
          50% { background-color: #3d0c0c; } /* Rojo oscuro de alarma */
          100% { background-color: #121212; }
        }
        body { 
          margin: 0; 
          animation: warPulse 4s infinite; /* La animación dura 4 segundos y se repite infinito */
        }
      `}</style>

      <h1 style={{ 
        textAlign: 'center', 
        color: '#00d1b2', 
        marginBottom: '30px', 
        textShadow: '2px 2px 4px #000' 
      }}>
        Simulador CUC: Zombies vs Robots
      </h1>
      
      <ClientBoard characters={characters} battles={battles} />
    </main>
  );
}
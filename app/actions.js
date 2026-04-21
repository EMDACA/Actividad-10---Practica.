'use server'
import { prisma } from '../lib/prisma';
import { simulateBattle } from '../lib/battle';
import { revalidatePath } from 'next/cache';

export async function createCharacter(formData) {

  const health = parseFloat(formData.get('health')) || 0;
  const attack = parseFloat(formData.get('attack')) || 0;
  const defense = parseFloat(formData.get('defense')) || 0;
  const speed = parseFloat(formData.get('speed')) || 0;

  await prisma.character.create({
    data: {
      name: formData.get('name') || 'Sin Nombre',
      type: formData.get('type'),
      health: health,
      attack: attack,
      defense: defense,
      speed: speed,
    }
  });
  
  revalidatePath('/'); 
}

export async function runBattle(formData) {
  const char1Id = parseInt(formData.get('char1'));
  const char2Id = parseInt(formData.get('char2'));

  const char1 = await prisma.character.findUnique({ where: { id: char1Id } });
  const char2 = await prisma.character.findUnique({ where: { id: char2Id } });

  const result = simulateBattle(char1, char2);

  await prisma.battle.create({
    data: {
      character_1_id: char1.id,
      character_2_id: char2.id,
      winner_id: result.winner_id,
      turns: result.turns,
    }
  });
  revalidatePath('/');
}
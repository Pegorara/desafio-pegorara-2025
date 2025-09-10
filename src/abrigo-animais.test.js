import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve respeitar a regra de gatos não dividirem brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,RATO,LASER', 'RATO,BOLA,LASER', 'Mimi,Zero');
      
      const mimiComPessoa1 = resultado.lista.includes('Mimi - pessoa 1');
      const zeroComPessoa1 = resultado.lista.includes('Zero - pessoa 1');
      const mimiComPessoa2 = resultado.lista.includes('Mimi - pessoa 2');
      const zeroComPessoa2 = resultado.lista.includes('Zero - pessoa 2');
      
      expect(mimiComPessoa1 && zeroComPessoa1).toBe(false);
      expect(mimiComPessoa2 && zeroComPessoa2).toBe(false);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve respeitar a regra especial do Loco', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,SKATE', 'NOVELO,CAIXA', 'Rex,Loco');
      
      expect(resultado.lista.includes('Rex - pessoa 1')).toBe(true);
      
      expect(resultado.lista.includes('Loco - pessoa 1')).toBe(true);
      expect(resultado.erro).toBeFalsy();
  });

  test('Loco deve ficar no abrigo se não tiver companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO', 'RATO,SKATE', 'Loco');
      
      expect(resultado.lista[0]).toBe('Loco - abrigo');
      expect(resultado.lista.length).toBe(1);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve respeitar o limite de 3 animais por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,CAIXA,NOVELO,SKATE', 'RATO,BOLA,LASER,CAIXA,NOVELO,SKATE', 
      'Rex,Mimi,Fofo,Zero,Bola,Bebe,Loco');
      
      const animaisPessoa1 = resultado.lista.filter(item => item.includes('pessoa 1')).length;
      const animaisPessoa2 = resultado.lista.filter(item => item.includes('pessoa 2')).length;
      
      expect(animaisPessoa1).toBeLessThanOrEqual(3);
      expect(animaisPessoa2).toBeLessThanOrEqual(3);
      expect(resultado.erro).toBeFalsy();
  });
  
  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,XIQUITA', 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedos duplicados na lista da pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,BOLA', 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });
  
  test('Deve rejeitar brinquedos duplicados na lista da pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar animais duplicados na lista de adoção', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,BOLA', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar se Loco for o único animal na lista de adoção', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('SKATE,RATO', 'RATO,SKATE', 'Loco,Loco');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Se ambos podem adotar, o animal fica no abrigo', () => {
  const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,BOLA', 'Rex');
  expect(resultado.lista).toEqual(['Rex - abrigo']);
  });

  test('Loco fica no abrigo se ambos possuem todos os brinquedos favoritos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('SKATE,RATO', 'SKATE,RATO', 'Loco');
    expect(resultado.lista).toEqual(['Loco - abrigo']);
  });

  test('Não pode adotar se a pessoa já atingiu o limite de animais', () => {
    const abrigo = new AbrigoAnimais();
    const animal = { tipo: 'cão', brinquedos: ['RATO'] };
    const resultado = abrigo.podeAdotar(animal, ['RATO'], false);

    expect(resultado).toBe(false);
  });

  test('Deve rejeitar parâmetros não-string em validarEntradas', () => {
    const resultado = new AbrigoAnimais().validarEntradas(123, 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Parâmetros inválidos');
  });

  test('Deve retornar erro interno se ocorrer exceção', () => {
    const abrigo = new AbrigoAnimais();
    
    abrigo.animais = null;

    const resultado = abrigo.encontraPessoas('RATO', 'RATO', 'Rex');
    expect(resultado.erro).toBe('Erro interno');
  });
});

class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const validacao = this.validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
      if (validacao.erro) {
        return validacao;
      }

      const brinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim());
      const brinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim());
      const animais = ordemAnimais.split(',').map(a => a.trim());

      let contadorPessoa1 = 0;
      let contadorPessoa2 = 0;
      const resultado = [];
      const animaisAdotados = [];

      for (const nomeAnimal of animais) {
        const animal = this.animais[nomeAnimal];
        
        if (!animal) {
          return { erro: 'Animal inválido' };
        }

        if (contadorPessoa1 >= 3 && contadorPessoa2 >= 3) {
          resultado.push(`${nomeAnimal} - abrigo`);
          continue;
        }

        if (nomeAnimal === 'Loco') {
          if (animaisAdotados.length === 0) {
            resultado.push(`${nomeAnimal} - abrigo`);
            continue;
          }
          
          const pessoa1TemBrinquedos = animal.brinquedos.every(b => brinquedos1.includes(b));
          const pessoa2TemBrinquedos = animal.brinquedos.every(b => brinquedos2.includes(b));
          
          if (pessoa1TemBrinquedos && pessoa2TemBrinquedos && contadorPessoa1 < 3 && contadorPessoa2 < 3) {
            resultado.push(`${nomeAnimal} - abrigo`);
          } else if (pessoa1TemBrinquedos && contadorPessoa1 < 3) {
            resultado.push(`${nomeAnimal} - pessoa 1`);
            contadorPessoa1++;
            animaisAdotados.push(nomeAnimal);
          } else if (pessoa2TemBrinquedos && contadorPessoa2 < 3) {
            resultado.push(`${nomeAnimal} - pessoa 2`);
            contadorPessoa2++;
            animaisAdotados.push(nomeAnimal);
          } else {
            resultado.push(`${nomeAnimal} - abrigo`);
          }
          continue;
        }

        let pessoa1Pode = this.podeAdotar(animal, brinquedos1, contadorPessoa1 < 3);
        let pessoa2Pode = this.podeAdotar(animal, brinquedos2, contadorPessoa2 < 3);

        if (animal.tipo === 'gato') {
          for (const animalAdotado of animaisAdotados) {
            const animalAdotadoObj = this.animais[animalAdotado];
            if (animalAdotadoObj.tipo === 'gato') {
              const brinquedosComuns = animal.brinquedos.filter(b => animalAdotadoObj.brinquedos.includes(b));
              if (brinquedosComuns.length > 0) {
                if (resultado.includes(`${animalAdotado} - pessoa 1`)) {
                  pessoa1Pode = false;
                }
                if (resultado.includes(`${animalAdotado} - pessoa 2`)) {
                  pessoa2Pode = false;
                }
              }
            }
          }
        }

        if (pessoa1Pode && pessoa2Pode) {
          resultado.push(`${nomeAnimal} - abrigo`);
        } else if (pessoa1Pode && contadorPessoa1 < 3) {
          resultado.push(`${nomeAnimal} - pessoa 1`);
          contadorPessoa1++;
          animaisAdotados.push(nomeAnimal);
        } else if (pessoa2Pode && contadorPessoa2 < 3) {
          resultado.push(`${nomeAnimal} - pessoa 2`);
          contadorPessoa2++;
          animaisAdotados.push(nomeAnimal);
        } else {
          resultado.push(`${nomeAnimal} - abrigo`);
        }
      }

      resultado.sort();

      return { lista: resultado };
    } catch (error) {
      return { erro: 'Erro interno' };
    }
  }

  validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    if (typeof brinquedosPessoa1 !== 'string' || 
        typeof brinquedosPessoa2 !== 'string' || 
        typeof ordemAnimais !== 'string') {
      return { erro: 'Parâmetros inválidos' };
    }

    const brinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim());
    if (!this.validarBrinquedos(brinquedos1)) {
      return { erro: 'Brinquedo inválido' };
    }

    const brinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim());
    if (!this.validarBrinquedos(brinquedos2)) {
      return { erro: 'Brinquedo inválido' };
    }

    const animais = ordemAnimais.split(',').map(a => a.trim());
    if (!this.validarAnimais(animais)) {
      return { erro: 'Animal inválido' };
    }

    return { sucesso: true };
  }

  validarBrinquedos(brinquedos) {
    const brinquedosUnicos = new Set(brinquedos);
    if (brinquedosUnicos.size !== brinquedos.length) {
      return false;
    }

    for (const brinquedo of brinquedos) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        return false;
      }
    }

    return true;
  }

  validarAnimais(animais) {
    const animaisUnicos = new Set(animais);
    if (animaisUnicos.size !== animais.length) {
      return false;
    }

    for (const animal of animais) {
      if (!this.animais[animal]) {
        return false;
      }
    }

    return true;
  }

  podeAdotar(animal, brinquedosPessoa, podeTerMaisAnimais) {
    if (!podeTerMaisAnimais) {
      return false;
    }

    const brinquedosFavoritos = animal.brinquedos;
    let indiceBrinquedo = 0;

    for (const brinquedo of brinquedosPessoa) {
      if (indiceBrinquedo < brinquedosFavoritos.length && 
          brinquedo === brinquedosFavoritos[indiceBrinquedo]) {
        indiceBrinquedo++;
      }
    }

    return indiceBrinquedo === brinquedosFavoritos.length;
  }
}

export { AbrigoAnimais as AbrigoAnimais };

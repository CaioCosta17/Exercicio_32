import { fireEvent, render, screen } from '@testing-library/react';
import PostComment from '.';

describe('Teste para o componente Post', () => {
    it('Deve renderizar o componente corretamente', () => {
        render(<PostComment />);
        // Verifica se o botão 'Comentar' está presente na tela
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    })

    it('Deve adicionar dois comentários com sucesso e listá-los', () => {
        render(<PostComment />)

        // Variáveis de Testes
        const campoComentario = screen.getByTestId('campo-comentario');
        const botaoComentar = screen.getByTestId('botao-comentar');

        // --- Primeiro comentário ---
        const textoComentario1 = 'Primeiro comentário de teste!';

        // Simula a digitação do primeiro comentário
        fireEvent.change(campoComentario, {
            target: {
                value: textoComentario1
            }
        });

        // Clicar no botao 'Comentar'
        fireEvent.click(botaoComentar);

        // Verificação 1: O primeiro comentário deve estar na lista
        expect(screen.getByText(textoComentario1)).toBeInTheDocument();

        // Verificação 2: Deve haver 1 item na lista
        let listaComentarios = screen.getAllByTestId('item-comentario');
        expect(listaComentarios).toHaveLength(1);

        // --- Segundo Comentário ---
        const textoComentario2 = 'Segundo comentário de teste!'

        // Simula a digitação do segundo comentário
        fireEvent.change(campoComentario, {
            target: {
                value: textoComentario2
            }
        });

        // Clicar no botão 'Comentar' novamente 
        fireEvent.click(botaoComentar);

        // Verificação 1: O segundo comentário deve estar na lista
        expect(screen.getByText(textoComentario2)).toBeInTheDocument();

        // Verificação 2: Deve haver 2 comentários na lista
        listaComentarios = screen.getAllByTestId('item-comentario');
        expect(listaComentarios).toHaveLength(2);
    });
});
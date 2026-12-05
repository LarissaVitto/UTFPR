#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define NUM_MOLDURAS 4

typedef struct No{
    int pagina;
    struct No *proximo;
}No;

typedef struct{
    No *inicio;
    No *fim;
    int tamanho;
}Lista;

void iniciarLista(Lista *l){
    l->inicio = NULL;
    l->fim = NULL;
    l->tamanho = 0;
}

bool listaVazia(Lista *l){
    return l->inicio == NULL;
}

bool buscar(Lista *l, int pagina){
    No *aux = l->inicio;

    while(aux != NULL){
        if(aux->pagina == pagina)
            return true;

        aux = aux->proximo;
    }
    return false;
}

void inserirFinal(Lista *l, int pagina){
    No *novo = malloc(sizeof(No));
    novo->pagina = pagina;
    novo->proximo = NULL;

    if(listaVazia(l)){
        l->inicio = novo;
    }else{
        l->fim->proximo = novo;
    }

    l->fim = novo;
    l->tamanho++;
}

int removerInicio(Lista *l){
    No *aux = l->inicio;
    int pagina = aux->pagina;
    l->inicio = aux->proximo;

    if (l->inicio == NULL)
        l->fim = NULL;

    free(aux);
    l->tamanho--;
    return pagina;
}

void moverFinal(Lista *l, int pagina){
    No *ant = NULL;
    No *atual = l->inicio;

    while (atual != NULL && atual->pagina != pagina){
        ant = atual;
        atual = atual->proximo;
    }

    if(atual == NULL || atual == l->fim)
        return;

    if(ant == NULL){
        l->inicio = atual->proximo;
    }else{
        ant->proximo = atual->proximo;
    }

    atual->proximo = NULL;
    l->fim->proximo = atual;
    l->fim = atual;
}

void exibir(Lista *l, int passo, int pagina, bool fault, int removida){
    int molduras[NUM_MOLDURAS] = {-1, -1, -1, -1};
    No *aux = l->inicio;
    int i = 0;

    while (aux != NULL){
        molduras[i++] = aux->pagina;
        aux = aux->proximo;
    }

    printf("%2d    | %2d     | ", passo, pagina);

    for (int j = 0; j < NUM_MOLDURAS; j++){
        if (molduras[j] == -1){
            printf(" - | ");
        }else{
            printf("%2d | ", molduras[j]);
        }
    }

    printf("%-10s | ", fault ? "Page fault" : "Acerto");

    if (removida == -1){
        printf("-\n");
    }else{
        printf("%d\n", removida);
    }
}

void simular(int seq[], int tamanho, bool lru) {
    Lista lista;
    iniciarLista(&lista);

    int faults = 0;
    int acertos = 0;

    printf("\n--- SIMULACAO %s ---\n", lru ? "LRU" : "FIFO");

    printf("Passo | Pagina | M1 | M2 | M3 | M4 | Resultado  | Removida\n");

    for(int i = 0; i < tamanho; i++){
        int pagina = seq[i];
        int removida = -1;
        bool fault = false;

        if(buscar(&lista, pagina)){
            acertos++;

            if(lru) moverFinal(&lista, pagina);

        }else{
            fault = true;
            faults++;

            if(lista.tamanho == NUM_MOLDURAS)
                removida = removerInicio(&lista);

            inserirFinal(&lista, pagina);
        }

        exibir(&lista, i + 1, pagina, fault, removida);
    }

    float taxaFaults = (float)faults / tamanho * 100;
    float taxaSucesso = (float)acertos / tamanho * 100;

    printf("\nTotal de page faults: %d\n", faults);
    printf("Total de acertos: %d\n", acertos);

    printf("Taxa de page faults: %.2f%%\n", taxaFaults);
    printf("Taxa de sucesso: %.2f%%\n", taxaSucesso);

    while (!listaVazia(&lista))
        removerInicio(&lista);
}

int main(){
    int padrao[] = {2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 6, 3, 7, 2};
    int opcao;

    printf("GERENCIAMENTO DE MEMORIA\n");
    
    printf("Paginas virtuais: 20\n");
    printf("Tamanho da pagina: 4 KB\n");
    printf("Molduras disponiveis: 4\n");
    printf("Memoria disponivel: 16 KB\n");

    printf("\n1 - Sequencia padrao\n");
    printf("2 - Digitar sequencia\n");
    printf("Opcao: ");
    scanf("%d", &opcao);

    switch(opcao){
        case 1:{
            int tamanho = sizeof(padrao) / sizeof(padrao[0]);

            printf("\nSequencia padrao: ");
            for(int i = 0; i < tamanho; i++){
                printf("%d ", padrao[i]);
            }
            printf("\n");

            simular(padrao, tamanho, false);
            simular(padrao, tamanho, true);
            break;
        }

        case 2: {
        int n;

        printf("Quantidade de paginas a ser digitada: ");
        scanf("%d", &n);

        if(n <= 0){
            printf("Quantidade invalida!\n");
            break;
        }

        int *seq = malloc(n * sizeof(int));

        if(seq == NULL){
            printf("Erro ao alocar memoria!\n");
            return 1;
        }

        printf("Digite as %d paginas separadas por espaco: ", n);

        for(int i = 0; i < n; i++){
            scanf("%d", &seq[i]);
        }

        printf("\nSequencia digitada: ");

        for(int i = 0; i < n; i++){
            printf("%d ", seq[i]);
        }

        printf("\n");

        simular(seq, n, false);
        simular(seq, n, true);

        free(seq);
        break;
    }
        default:
            printf("Opcao invalida!\n");
        }
    return 0;
}

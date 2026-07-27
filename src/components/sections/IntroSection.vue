<template>
    <section class="intro">
        <div v-reveal class="container reveal">
            <p>
                Estamos aqui para apresentar uma ferramenta que vai elevar a sua produtividade a um novo patamar e ajudá-lo a criar projetos incríveis com mais rapidez e
                eficiência. Conheça o Projeto Colibri, um SDK em Golang, a solução definitiva para desenvolvedores que buscam por alta performance e um workflow otimizado
            </p>
        </div>
    </section>
</template>

<style scoped>
.intro {
    padding: 116px 0 105px;
    background: var(--color-white);
}

p {
    max-width: 790px;
    margin: 0 auto;
    color: var(--color-slate);
    font-size: 1.04rem;
    line-height: 1.75;
    text-align: center;
}

@media (max-width: 640px) {
    .intro {
        padding: 60px 0;
    }

    p {
        max-width: 330px;
        font-size: 0.78rem;
        line-height: 1.7;
    }
}
</style>

<script setup>
import { reactive } from 'vue'
import pubs from '../data/publications.js'

const selected = pubs.filter((p) => p.selected)
const scholarUrl = 'https://scholar.google.com/citations?user=4tLG8zwAAAAJ&hl=en&oi=ao'

// The title links to the paper's first active listed URL.
const mainHref = (p) => p.links?.find((l) => l.href && !l.disabled)?.href

const openBib = reactive({})
const copiedBib = reactive({})
const copyTimers = {}

function copyText(text, key) {
  const markCopied = () => {
    copiedBib[key] = true
    clearTimeout(copyTimers[key])
    copyTimers[key] = setTimeout(() => {
      copiedBib[key] = false
    }, 1800)
  }
  const fallback = () => {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try {
      document.execCommand('copy')
      markCopied()
    } finally {
      document.body.removeChild(ta)
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(markCopied).catch(fallback)
  } else {
    fallback()
  }
}

function toggleAndCopyBib(p) {
  const isOpening = !openBib[p.title]
  openBib[p.title] = isOpening
  if (isOpening && p.bibtex) {
    copyText(p.bibtex, p.title)
  }
}
</script>

<template>
  <section class="section" id="publications">
    <h2 class="section-title">Selected Publications</h2>

    <div class="pub-list">
      <div v-for="p in selected" :key="p.title" class="pub-card">
        <div class="pub-card-inner">
          <div class="pub-card-body">
            <div v-if="p.pubTags" class="pub-tags">
              <span v-for="t in p.pubTags" :key="t.label" class="tag" :class="`tag-${t.type}`">{{
                t.label
              }}</span>
            </div>
            <div class="pub-title">
              <a v-if="mainHref(p)" :href="mainHref(p)" target="_blank" rel="noopener">{{ p.title }}</a>
              <template v-else>{{ p.title }}</template>
            </div>
            <div class="pub-authors" v-html="p.authorsHtml"></div>
            <div class="pub-venue" v-html="p.venueHtml"></div>
            <div v-if="(p.links && p.links.length) || p.bibtex" class="pub-links">
              <template v-for="l in p.links" :key="l.label">
                <a
                  v-if="l.href && !l.disabled"
                  :href="l.href"
                  target="_blank"
                  rel="noopener"
                  class="pub-link"
                  >{{ l.label }}</a
                >
                <span
                  v-else
                  class="pub-link pub-link-disabled"
                  aria-disabled="true"
                  title="Coming soon"
                  >{{ l.label }}</span
                >
              </template>
              <button
                v-if="p.bibtex"
                type="button"
                class="pub-link"
                :class="{ 'pub-link-active': openBib[p.title] }"
                :aria-expanded="openBib[p.title] ? 'true' : 'false'"
                @click="toggleAndCopyBib(p)"
              >
                {{ copiedBib[p.title] ? 'BibTeX (Copied)' : 'BibTeX' }}
              </button>
            </div>
          </div>
          <img v-if="p.thumb" :src="p.thumb" :alt="p.title" class="pub-thumb" loading="lazy" />
        </div>

        <div v-if="p.bibtex && openBib[p.title]" class="pub-bibtex">
          <button
            type="button"
            class="pub-bibtex-copy"
            :class="{ copied: copiedBib[p.title] }"
            @click="copyText(p.bibtex, p.title)"
          >
            {{ copiedBib[p.title] ? 'Copied' : 'Copy' }}
          </button>
          <pre>{{ p.bibtex }}</pre>
        </div>
      </div>
    </div>

    <p class="pub-footnote">
      * equal contribution &nbsp;&middot;&nbsp;
      <a :href="scholarUrl" target="_blank" rel="noopener">View all publications &rarr;</a>
    </p>
  </section>
</template>

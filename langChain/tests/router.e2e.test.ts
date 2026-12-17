import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer } from '../src/server.ts'


test('command upper transforms message into UPPERCASE', async () => {
    const app = createServer()
    const msg = 'make THis message UPPER please!'
    const expected = msg.toUpperCase()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body:{ question: msg }
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})

test('command lower transforms message into lowercase', async () => {
    const app = createServer()
    const msg = 'MAKE THIS MESSAGE LOWER PLEASE!'
    const expected = msg.toLowerCase()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body:{ question: msg }
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})

test('unknown command returns Text Genie help', async () => {
    const app = createServer()
    const msg = 'HEY THERE!'
    const expected = 'Sou seu Text Genie! Peça uppercase, lowercase, titlecase ou reverse para transformar o texto.'
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body:{ question: msg }
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, expected)
})

test('command titlecase capitalizes each word', async () => {
    const app = createServer()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body: { question: 'titlecase: ola mundo brilhante' }
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, 'Titlecase: Ola Mundo Brilhante')
})

test('command titlecase normalizes mixed case after punctuation', async () => {
    const app = createServer()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body: { question: 'titlecase: ola, MUNDO brilhante!' }
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, 'Titlecase: Ola, Mundo Brilhante!')
})

test('command reverse reverses the input', async () => {
    const app = createServer()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body: { question: 'reverse: genie' }
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.body, 'eineg :esrever')
})

test('command detection does not match inside unrelated words', async () => {
    const app = createServer()
    const response = await app.inject({
        method: 'POST',
        url: '/chat',
        body: { question: 'the uppermost shelf' }
    })
    assert.equal(response.statusCode, 200)
    assert.match(response.body, /^Sou seu Text Genie!/)
})
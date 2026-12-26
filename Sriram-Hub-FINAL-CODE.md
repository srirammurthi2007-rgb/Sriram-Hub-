# Sriram Hub — Complete Final Code

Generated from the working tree on 2026-12-26 (includes footer contact email update and the separate password-protected demo admin panel). Nothing has been committed or pushed.

This bundle contains every source file that makes up the final storefront and demo admin panel (including the 12 SVG illustrations, build checks, tests and package-lock). It intentionally excludes `.env`, `data/`, `storage/` and `node_modules/`.

## Contents

- `package.json`
- `package-lock.json`
- `server.js`
- `src/catalog.js`
- `src/admin.js`
- `src/demo-orders.js`
- `api/index.js`
- `vercel.json`
- `.env.example`
- `.gitignore`
- `scripts/build.js`
- `tests/api-smoke.js`
- `README.md`
- `public/index.html`
- `public/shop.html`
- `public/product.html`
- `public/cart.html`
- `public/checkout.html`
- `public/order-success.html`
- `public/404.html`
- `public/admin/index.html`
- `public/admin/admin.css`
- `public/admin/admin.js`
- `public/js/app.js`
- `public/css/styles.css`
- `public/images/logo.svg`
- `public/images/products/classic-crew-tee.svg`
- `public/images/products/classic-denim-jacket.svg`
- `public/images/products/everyday-oxford-shirt.svg`
- `public/images/products/everyday-windbreaker.svg`
- `public/images/products/lightweight-bomber-jacket.svg`
- `public/images/products/linen-weekend-shirt.svg`
- `public/images/products/midnight-formal-shirt.svg`
- `public/images/products/oversized-print-tee.svg`
- `public/images/products/relaxed-cargo-denim.svg`
- `public/images/products/slim-tapered-black-jeans.svg`
- `public/images/products/straight-fit-indigo-jeans.svg`
- `public/images/products/striped-pocket-tee.svg`

---

## `package.json`

```json
{
  "name": "sriram-hub",
  "version": "3.0.0",
  "private": true,
  "description": "Sriram Hub — a men's wear demo store with a fake checkout, built with Node.js, Express and vanilla JS.",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "build": "node scripts/build.js",
    "test": "npm run build && npm run test:api",
    "test:api": "node tests/api-smoke.js"
  },
  "keywords": [
    "demo",
    "ecommerce",
    "express",
    "menswear",
    "sriram-hub"
  ],
  "license": "MIT",
  "engines": {
    "node": ">=18"
  },
  "dependencies": {
    "express": "^4.21.2"
  }
}
```


---

## `package-lock.json`

```json
{
  "name": "sriram-hub",
  "version": "3.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "sriram-hub",
      "version": "3.0.0",
      "license": "MIT",
      "dependencies": {
        "express": "^4.21.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/accepts": {
      "version": "1.3.9",
      "resolved": "https://registry.npmjs.org/accepts/-/accepts-1.3.9.tgz",
      "integrity": "sha512-rE953YTErUDjIGLSJLf0OXT8AsdAFY8mI6ghNtJxWLNz5LqNYWCIJ8QfIZlDQI+QtmVUOGB59UrxMVdZ1Kni9Q==",
      "license": "MIT",
      "dependencies": {
        "mime-types": "~2.1.34",
        "negotiator": "~0.6.5"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/array-flatten": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/array-flatten/-/array-flatten-1.1.1.tgz",
      "integrity": "sha512-PCVAQswWemu6UdxsDFFX/+gVeYqKAod3D3UVm91jHwynguOwAvYPhx8nNlM++NqRcK6CxxpUafjmhIdKiHibqg==",
      "license": "MIT"
    },
    "node_modules/body-parser": {
      "version": "1.20.9",
      "resolved": "https://registry.npmjs.org/body-parser/-/body-parser-1.20.9.tgz",
      "integrity": "sha512-FISIQxV5u91Y9gvuFq3q/tA/qTqLJn3AhRcEvyozyhJTh5OBFFtv827AdHU7Rbyct4r+Ba1/99oFa1Y3yuFsdw==",
      "license": "MIT",
      "dependencies": {
        "bytes": "~3.1.2",
        "content-type": "~1.0.5",
        "debug": "2.6.9",
        "depd": "2.0.0",
        "destroy": "~1.2.0",
        "http-errors": "~2.0.1",
        "iconv-lite": "~0.4.24",
        "on-finished": "~2.4.1",
        "qs": "~6.16.0",
        "raw-body": "~2.5.3",
        "type-is": "~1.6.18",
        "unpipe": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.8",
        "npm": "1.2.8000 || >= 1.4.16"
      }
    },
    "node_modules/bytes": {
      "version": "3.1.2",
      "resolved": "https://registry.npmjs.org/bytes/-/bytes-3.1.2.tgz",
      "integrity": "sha512-/Nf7TyzTx6S3yRJObOAV7956r8cr2+Oj8AC5dt8wSP3BQAoeX58NoHyCU8P8zGkNXStjTSi6fzO6F0pBdcYbEg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/call-bind-apply-helpers": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/call-bind-apply-helpers/-/call-bind-apply-helpers-1.0.2.tgz",
      "integrity": "sha512-Sp1ablJ0ivDkSzjcaJdxEunN5/XvksFJ2sMBFfq6x0ryhQV/2b/KwFe21cMpmHtPOSij8K99/wSfoEuTObmuMQ==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/call-bound": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/call-bound/-/call-bound-1.0.4.tgz",
      "integrity": "sha512-+ys997U96po4Kx/ABpBCqhA9EuxJaQWDQg7295H4hBphv3IZg0boBKuwYpt4YXp6MZ5AmZQnU/tyMTlRpaSejg==",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "get-intrinsic": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/content-disposition": {
      "version": "0.5.4",
      "resolved": "https://registry.npmjs.org/content-disposition/-/content-disposition-0.5.4.tgz",
      "integrity": "sha512-FveZTNuGw04cxlAiWbzi6zTAL/lhehaWbTtgluJh4/E95DqMwTmha3KZN1aAWA8cFIhHzMZUvLevkw5Rqk+tSQ==",
      "license": "MIT",
      "dependencies": {
        "safe-buffer": "5.2.1"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/content-type": {
      "version": "1.0.5",
      "resolved": "https://registry.npmjs.org/content-type/-/content-type-1.0.5.tgz",
      "integrity": "sha512-nTjqfcBFEipKdXCv4YDQWCfmcLZKm81ldF0pAopTvyrFGVbcR6P/VAAd5G7N+0tTr8QqiU0tFadD6FK4NtJwOA==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/cookie": {
      "version": "0.7.2",
      "resolved": "https://registry.npmjs.org/cookie/-/cookie-0.7.2.tgz",
      "integrity": "sha512-yki5XnKuf750l50uGTllt6kKILY4nQ1eNIQatoXEByZ5dWgnKqbnqmTrBE5B4N7lrMJKQ2ytWMiTO2o0v6Ew/w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/cookie-signature": {
      "version": "1.0.6",
      "resolved": "https://registry.npmjs.org/cookie-signature/-/cookie-signature-1.0.6.tgz",
      "integrity": "sha512-QADzlaHc8icV8I7vbaJXJwod9HWYp8uCqf1xa4OfNu1T7JVxQIrUgOWtHdNDtPiywmFbiS12VjotIXLrKM3orQ==",
      "license": "MIT"
    },
    "node_modules/debug": {
      "version": "2.6.9",
      "resolved": "https://registry.npmjs.org/debug/-/debug-2.6.9.tgz",
      "integrity": "sha512-bC7ElrdJaJnPbAP+1EotYvqZsb3ecl5wi6Bfi6BJTUcNowp6cvspg0jXznRTKDjm/E7AdgFBVeAPVMNcKGsHMA==",
      "license": "MIT",
      "dependencies": {
        "ms": "2.0.0"
      }
    },
    "node_modules/depd": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/depd/-/depd-2.0.0.tgz",
      "integrity": "sha512-g7nH6P6dyDioJogAAGprGpCtVImJhpPk/roCzdb3fIh61/s/nPsfR6onyMwkCAR/OlC3yBC0lESvUoQEAssIrw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/destroy": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/destroy/-/destroy-1.2.0.tgz",
      "integrity": "sha512-2sJGJTaXIIaR1w4iJSNoN0hnMY7Gpc/n8D4qSCJw8QqFWXf7cuAgnEHxBpweaVcPevC2l3KpjYCx3NypQQgaJg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8",
        "npm": "1.2.8000 || >= 1.4.16"
      }
    },
    "node_modules/dunder-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/dunder-proto/-/dunder-proto-1.0.1.tgz",
      "integrity": "sha512-KIN/nDJBQRcXw0MLVhZE9iQHmG68qAVIBg9CqmUYjmQIhgij9U5MFvrqkUL5FbtyyzZuOeOt0zdeRe4UY7ct+A==",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.1",
        "es-errors": "^1.3.0",
        "gopd": "^1.2.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/ee-first": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/ee-first/-/ee-first-1.1.1.tgz",
      "integrity": "sha512-WMwm9LhRUo+WUaRN+vRuETqG89IgZphVSNkdFgeb6sS/E4OrDIN7t48CAewSHXc6C8lefD8KKfr5vY61brQlow==",
      "license": "MIT"
    },
    "node_modules/encodeurl": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/encodeurl/-/encodeurl-2.0.3.tgz",
      "integrity": "sha512-mIteYONiEfc4xWf2F1WXovh1c8npzS00vNeiUPdwFF+QlVJni+gNvpQltLMQhob8rew/bWWc/bGTuUr0EUGt0w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/es-define-property": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/es-define-property/-/es-define-property-1.0.1.tgz",
      "integrity": "sha512-e3nRfgfUZ4rNGL232gUgX06QNyyez04KdjFrF+LTRoOXmrOgFKDg4BCdsjW8EnT69eqdYGmRpJwiPVYNrCaW3g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-object-atoms": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/es-object-atoms/-/es-object-atoms-1.1.2.tgz",
      "integrity": "sha512-HWcBoN6NileqtSydK2FqHbS/LoDd2pqrnQHLyJzBj4kOp/ky2MWMN694xOfkK8/SnUsW2DH7EfyVlydKCsm1Zw==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/escape-html": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/escape-html/-/escape-html-1.0.3.tgz",
      "integrity": "sha512-NiSupZ4OeuGwr68lGIeym/ksIZMJodUGOSCZ/FSnTxcrekbvqrgdUxlJOMpijaKZVjAJrWrGs/6Jy8OMuyj9ow==",
      "license": "MIT"
    },
    "node_modules/etag": {
      "version": "1.8.1",
      "resolved": "https://registry.npmjs.org/etag/-/etag-1.8.1.tgz",
      "integrity": "sha512-aIL5Fx7mawVa300al2BnEE4iNvo1qETxLrPI/o05L7z6go7fCw1J6EQmbK4FmJ2AS7kgVF/KEZWufBfdClMcPg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/express": {
      "version": "4.22.3",
      "resolved": "https://registry.npmjs.org/express/-/express-4.22.3.tgz",
      "integrity": "sha512-Bdcs4+3qlpVlx2NRn6fgX2Ue2/gGRaPeawebgclM0ERSCqDpA+owF1fdPwjJUTAJWMTuAaxjDf+hzb0/4eKvvw==",
      "license": "MIT",
      "dependencies": {
        "accepts": "~1.3.8",
        "array-flatten": "1.1.1",
        "body-parser": "~1.20.5",
        "content-disposition": "~0.5.4",
        "content-type": "~1.0.4",
        "cookie": "~0.7.1",
        "cookie-signature": "~1.0.6",
        "debug": "2.6.9",
        "depd": "2.0.0",
        "encodeurl": "~2.0.0",
        "escape-html": "~1.0.3",
        "etag": "~1.8.1",
        "finalhandler": "~1.3.1",
        "fresh": "~0.5.2",
        "http-errors": "~2.0.0",
        "merge-descriptors": "1.0.3",
        "methods": "~1.1.2",
        "on-finished": "~2.4.1",
        "parseurl": "~1.3.3",
        "path-to-regexp": "~0.1.13",
        "proxy-addr": "~2.0.7",
        "qs": "~6.16.0",
        "range-parser": "~1.2.1",
        "safe-buffer": "5.2.1",
        "send": "~0.19.0",
        "serve-static": "~1.16.2",
        "setprototypeof": "1.2.0",
        "statuses": "~2.0.1",
        "type-is": "~1.6.18",
        "utils-merge": "1.0.1",
        "vary": "~1.1.2"
      },
      "engines": {
        "node": ">= 0.10.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/finalhandler": {
      "version": "1.3.2",
      "resolved": "https://registry.npmjs.org/finalhandler/-/finalhandler-1.3.2.tgz",
      "integrity": "sha512-aA4RyPcd3badbdABGDuTXCMTtOneUCAYH/gxoYRTZlIJdF0YPWuGqiAsIrhNnnqdXGswYk6dGujem4w80UJFhg==",
      "license": "MIT",
      "dependencies": {
        "debug": "2.6.9",
        "encodeurl": "~2.0.0",
        "escape-html": "~1.0.3",
        "on-finished": "~2.4.1",
        "parseurl": "~1.3.3",
        "statuses": "~2.0.2",
        "unpipe": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/forwarded": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/forwarded/-/forwarded-0.2.0.tgz",
      "integrity": "sha512-buRG0fpBtRHSTCOASe6hD258tEubFoRLb4ZNA6NxMVHNw2gOcwHo9wyablzMzOA5z9xA9L1KNjk/Nt6MT9aYow==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/fresh": {
      "version": "0.5.2",
      "resolved": "https://registry.npmjs.org/fresh/-/fresh-0.5.2.tgz",
      "integrity": "sha512-zJ2mQYM18rEFOudeV4GShTGIQ7RbzA7ozbU9I/XBpm7kqgMywgmylMwXHxZJmkVoYkna9d2pVXVXPdYTP9ej8Q==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/get-intrinsic": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/get-intrinsic/-/get-intrinsic-1.3.0.tgz",
      "integrity": "sha512-9fSjSaos/fRIVIp+xSJlE6lfwhES7LNtKaCBIamHsjr2na1BiABJPo0mOjjz8GJDURarmCPGqaiVg5mfjb98CQ==",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "es-define-property": "^1.0.1",
        "es-errors": "^1.3.0",
        "es-object-atoms": "^1.1.1",
        "function-bind": "^1.1.2",
        "get-proto": "^1.0.1",
        "gopd": "^1.2.0",
        "has-symbols": "^1.1.0",
        "hasown": "^2.0.2",
        "math-intrinsics": "^1.1.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/get-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/get-proto/-/get-proto-1.0.1.tgz",
      "integrity": "sha512-sTSfBjoXBp89JvIKIefqw7U2CCebsc74kiY6awiGogKtoSGbgjYE/G/+l9sF3MWFPNc9IcoOC4ODfKHfxFmp0g==",
      "license": "MIT",
      "dependencies": {
        "dunder-proto": "^1.0.1",
        "es-object-atoms": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/gopd": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/gopd/-/gopd-1.2.0.tgz",
      "integrity": "sha512-ZUKRh6/kUFoAiTAtTYPZJ3hw9wNxx+BIBOijnlG9PnrJsCcSjs1wyyD6vJpaYtgnzDrKYRSqf3OO6Rfa93xsRg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/has-symbols": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/has-symbols/-/has-symbols-1.1.0.tgz",
      "integrity": "sha512-1cDNdwJ2Jaohmb3sg4OmKaMBwuC48sYni5HUw2DvsC8LjGTLK9h+eb1X6RyuOHe4hT0ULCW68iomhjUoKUqlPQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/http-errors": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/http-errors/-/http-errors-2.0.1.tgz",
      "integrity": "sha512-4FbRdAX+bSdmo4AUFuS0WNiPz8NgFt+r8ThgNWmlrjQjt1Q7ZR9+zTlce2859x4KSXrwIsaeTqDoKQmtP8pLmQ==",
      "license": "MIT",
      "dependencies": {
        "depd": "~2.0.0",
        "inherits": "~2.0.4",
        "setprototypeof": "~1.2.0",
        "statuses": "~2.0.2",
        "toidentifier": "~1.0.1"
      },
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/iconv-lite": {
      "version": "0.4.24",
      "resolved": "https://registry.npmjs.org/iconv-lite/-/iconv-lite-0.4.24.tgz",
      "integrity": "sha512-v3MXnZAcvnywkTUEZomIActle7RXXeedOR31wwl7VlyoXO4Qi9arvSenNQWne1TcRwhCL1HwLI21bEqdpj8/rA==",
      "license": "MIT",
      "dependencies": {
        "safer-buffer": ">= 2.1.2 < 3"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/inherits": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/inherits/-/inherits-2.0.4.tgz",
      "integrity": "sha512-k/vGaX4/Yla3WzyMCvTQOXYeIHvqOKtnqBduzTHpzpQZzAskKMhZ2K+EnBiSM9zGSoIFeMpXKxa4dYeZIQqewQ==",
      "license": "ISC"
    },
    "node_modules/ipaddr.js": {
      "version": "1.9.1",
      "resolved": "https://registry.npmjs.org/ipaddr.js/-/ipaddr.js-1.9.1.tgz",
      "integrity": "sha512-0KI/607xoxSToH7GjN1FfSbLoU0+btTicjsQSWQlh/hZykN8KpmMf7uYwPW3R+akZ6R/w18ZlXSHBYXiYUPO3g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.10"
      }
    },
    "node_modules/math-intrinsics": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/math-intrinsics/-/math-intrinsics-1.1.0.tgz",
      "integrity": "sha512-/IXtbwEk5HTPyEwyKX6hGkYXxM9nbj64B+ilVJnC/R6B0pH5G4V3b0pVbL7DBj4tkhBAppbQUlf6F6Xl9LHu1g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/media-typer": {
      "version": "0.3.0",
      "resolved": "https://registry.npmjs.org/media-typer/-/media-typer-0.3.0.tgz",
      "integrity": "sha512-dq+qelQ9akHpcOl/gUVRTxVIOkAJ1wR3QAvb4RsVjS8oVoFjDGTc679wJYmUmknUF5HwMLOgb5O+a3KxfWapPQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/merge-descriptors": {
      "version": "1.0.3",
      "resolved": "https://registry.npmjs.org/merge-descriptors/-/merge-descriptors-1.0.3.tgz",
      "integrity": "sha512-gaNvAS7TZ897/rVaZ0nMtAyxNyi/pdbjbAwUpFQpN70GqnVfOiXpeUUMKRBmzXaSQ8DdTX4/0ms62r2K+hE6mQ==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/methods": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/methods/-/methods-1.1.2.tgz",
      "integrity": "sha512-iclAHeNqNm68zFtnZ0e+1L2yUIdvzNoauKU4WBA3VvH/vPFieF7qfRlwUZU+DA9P9bPXIS90ulxoUoCH23sV2w==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/mime": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/mime/-/mime-1.6.0.tgz",
      "integrity": "sha512-x0Vn8spI+wuJ1O6S7gnbaQg8Pxh4NNHb7KSINmEWKiPE4RKOplvijn+NkmYmmRgP68mc70j2EbeTFRsrswaQeg==",
      "license": "MIT",
      "bin": {
        "mime": "cli.js"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/mime-db": {
      "version": "1.52.0",
      "resolved": "https://registry.npmjs.org/mime-db/-/mime-db-1.52.0.tgz",
      "integrity": "sha512-sPU4uV7dYlvtWJxwwxHD0PuihVNiE7TyAbQ5SWxDCB9mUYvOgroQOwYQQOKPJ8CIbE+1ETVlOoK1UC2nU3gYvg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/mime-types": {
      "version": "2.1.35",
      "resolved": "https://registry.npmjs.org/mime-types/-/mime-types-2.1.35.tgz",
      "integrity": "sha512-ZDY+bPm5zTTF+YpCrAU9nK0UgICYPT0QtT1NZWFv4s++TNkcgVaT0g6+4R2uI4MjQjzysHB1zxuWL50hzaeXiw==",
      "license": "MIT",
      "dependencies": {
        "mime-db": "1.52.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/ms": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.0.0.tgz",
      "integrity": "sha512-Tpp60P6IUJDTuOq/5Z8cdskzJujfwqfOTkrwIwj7IRISpnkJnT6SyJ4PCPnGMoFjC9ddhal5KVIYtAt97ix05A==",
      "license": "MIT"
    },
    "node_modules/negotiator": {
      "version": "0.6.5",
      "resolved": "https://registry.npmjs.org/negotiator/-/negotiator-0.6.5.tgz",
      "integrity": "sha512-vW9jHoEh5h9LhFq1ty5UHkTKj41A4KXFxNhGt9NjLgftg+90zM0JztED16gRa9p+b/8R36ACwBTomlsQVgXnFQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/object-inspect": {
      "version": "1.14.0",
      "resolved": "https://registry.npmjs.org/object-inspect/-/object-inspect-1.14.0.tgz",
      "integrity": "sha512-IVgHNlp/jwQX271+Xzoq9LZNTWXxZK+cEOrGBOBxXNbn7fapnZ+Ts6TVMgNOuAezwG2wdtnMX97tTPK6VEnuOQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/on-finished": {
      "version": "2.4.2",
      "resolved": "https://registry.npmjs.org/on-finished/-/on-finished-2.4.2.tgz",
      "integrity": "sha512-ATWUv387i+nLD49EiDoOft5scf32Vsdz3ktrQJG9bi7jRFmaXTssvyvj1EmeKVVgvesbqUtvQQvaS2TpTukAZQ==",
      "license": "MIT",
      "dependencies": {
        "ee-first": "1.1.1"
      },
      "engines": {
        "node": ">= 0.8"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/parseurl": {
      "version": "1.3.3",
      "resolved": "https://registry.npmjs.org/parseurl/-/parseurl-1.3.3.tgz",
      "integrity": "sha512-CiyeOxFT/JZyN5m0z9PfXw4SCBJ6Sygz1Dpl0wqjlhDEGGBP1GnsUVEL0p63hoG1fcj3fHynXi9NYO4nWOL+qQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/path-to-regexp": {
      "version": "0.1.13",
      "resolved": "https://registry.npmjs.org/path-to-regexp/-/path-to-regexp-0.1.13.tgz",
      "integrity": "sha512-A/AGNMFN3c8bOlvV9RreMdrv7jsmF9XIfDeCd87+I8RNg6s78BhJxMu69NEMHBSJFxKidViTEdruRwEk/WIKqA==",
      "license": "MIT"
    },
    "node_modules/proxy-addr": {
      "version": "2.0.8",
      "resolved": "https://registry.npmjs.org/proxy-addr/-/proxy-addr-2.0.8.tgz",
      "integrity": "sha512-5nnx0yGyVUcY6t9RnWcARWtwT9F1D8O9rt08htPvnd49W1IgZtmLkhu9WfMzQj1cFxjHIO6connUNVW5k7AVyQ==",
      "license": "MIT",
      "dependencies": {
        "forwarded": "0.2.0",
        "ipaddr.js": "1.9.1"
      },
      "engines": {
        "node": ">= 0.10"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/express"
      }
    },
    "node_modules/qs": {
      "version": "6.16.3",
      "resolved": "https://registry.npmjs.org/qs/-/qs-6.16.3.tgz",
      "integrity": "sha512-sW09qAaIaVrB8p5tTWxx32sY5b0gZnF2tMBX/vwlv4iv5lvri8GnpYWKRKunDgrOF0YgjFZOPvUh8/QMmYhoww==",
      "license": "BSD-3-Clause",
      "dependencies": {
        "es-define-property": "^1.0.1",
        "side-channel": "^1.1.1"
      },
      "engines": {
        "node": ">=0.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/range-parser": {
      "version": "1.2.1",
      "resolved": "https://registry.npmjs.org/range-parser/-/range-parser-1.2.1.tgz",
      "integrity": "sha512-Hrgsx+orqoygnmhFbKaHE6c296J+HTAQXoxEF6gNupROmmGJRoyzfG3ccAveqCBrwr/2yxQ5BVd/GTl5agOwSg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/raw-body": {
      "version": "2.5.3",
      "resolved": "https://registry.npmjs.org/raw-body/-/raw-body-2.5.3.tgz",
      "integrity": "sha512-s4VSOf6yN0rvbRZGxs8Om5CWj6seneMwK3oDb4lWDH0UPhWcxwOWw5+qk24bxq87szX1ydrwylIOp2uG1ojUpA==",
      "license": "MIT",
      "dependencies": {
        "bytes": "~3.1.2",
        "http-errors": "~2.0.1",
        "iconv-lite": "~0.4.24",
        "unpipe": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/safe-buffer": {
      "version": "5.2.1",
      "resolved": "https://registry.npmjs.org/safe-buffer/-/safe-buffer-5.2.1.tgz",
      "integrity": "sha512-rp3So07KcdmmKbGvgaNxQSJr7bGVSVk5S9Eq1F+ppbRo70+YeaDxkw5Dd8NPN+GD6bjnYm2VuPuCXmpuYvmCXQ==",
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/safer-buffer": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/safer-buffer/-/safer-buffer-2.1.2.tgz",
      "integrity": "sha512-YZo3K82SD7Riyi0E1EQPojLz7kpepnSQI9IyPbHHg1XXXevb5dJI7tpyN2ADxGcQbHG7vcyRHk0cbwqcQriUtg==",
      "license": "MIT"
    },
    "node_modules/send": {
      "version": "0.19.2",
      "resolved": "https://registry.npmjs.org/send/-/send-0.19.2.tgz",
      "integrity": "sha512-VMbMxbDeehAxpOtWJXlcUS5E8iXh6QmN+BkRX1GARS3wRaXEEgzCcB10gTQazO42tpNIya8xIyNx8fll1OFPrg==",
      "license": "MIT",
      "dependencies": {
        "debug": "2.6.9",
        "depd": "2.0.0",
        "destroy": "1.2.0",
        "encodeurl": "~2.0.0",
        "escape-html": "~1.0.3",
        "etag": "~1.8.1",
        "fresh": "~0.5.2",
        "http-errors": "~2.0.1",
        "mime": "1.6.0",
        "ms": "2.1.3",
        "on-finished": "~2.4.1",
        "range-parser": "~1.2.1",
        "statuses": "~2.0.2"
      },
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/send/node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "license": "MIT"
    },
    "node_modules/serve-static": {
      "version": "1.16.3",
      "resolved": "https://registry.npmjs.org/serve-static/-/serve-static-1.16.3.tgz",
      "integrity": "sha512-x0RTqQel6g5SY7Lg6ZreMmsOzncHFU7nhnRWkKgWuMTu5NN0DR5oruckMqRvacAN9d5w6ARnRBXl9xhDCgfMeA==",
      "license": "MIT",
      "dependencies": {
        "encodeurl": "~2.0.0",
        "escape-html": "~1.0.3",
        "parseurl": "~1.3.3",
        "send": "~0.19.1"
      },
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/setprototypeof": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/setprototypeof/-/setprototypeof-1.2.0.tgz",
      "integrity": "sha512-E5LDX7Wrp85Kil5bhZv46j8jOeboKq5JMmYM3gVGdGH8xFpPWXUMsNrlODCrkoxMEeNi/XZIwuRvY4XNwYMJpw==",
      "license": "ISC"
    },
    "node_modules/side-channel": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/side-channel/-/side-channel-1.1.1.tgz",
      "integrity": "sha512-6x6dK6zJdpTzF4sQeNYxwtvBzf6Eg4GtlesS94HOvTudUeyK2WXAaIfmDgsyslYrRBeFIlsi54AYsFGUuhmvrQ==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4",
        "side-channel-list": "^1.0.1",
        "side-channel-map": "^1.0.1",
        "side-channel-weakmap": "^1.0.2"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-list": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/side-channel-list/-/side-channel-list-1.0.1.tgz",
      "integrity": "sha512-mjn/0bi/oUURjc5Xl7IaWi/OJJJumuoJFQJfDDyO46+hBWsfaVM65TBHq2eoZBhzl9EchxOijpkbRC8SVBQU0w==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-map": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/side-channel-map/-/side-channel-map-1.0.1.tgz",
      "integrity": "sha512-VCjCNfgMsby3tTdo02nbjtM/ewra6jPHmpThenkTYh8pG9ucZ/1P8So4u4FGBek/BjpOVsDCMoLA/iuBKIFXRA==",
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-weakmap": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/side-channel-weakmap/-/side-channel-weakmap-1.0.2.tgz",
      "integrity": "sha512-WPS/HvHQTYnHisLo9McqBHOJk2FkHO/tlpvldyrnem4aeQp4hai3gythswg6p01oSoTl58rcpiFAjF2br2Ak2A==",
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3",
        "side-channel-map": "^1.0.1"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/statuses": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/statuses/-/statuses-2.0.2.tgz",
      "integrity": "sha512-DvEy55V3DB7uknRo+4iOGT5fP1slR8wQohVdknigZPMpMstaKJQWhwiYBACJE3Ul2pTnATihhBYnRhZQHGBiRw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/toidentifier": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/toidentifier/-/toidentifier-1.0.1.tgz",
      "integrity": "sha512-o5sSPKEkg/DIQNmH43V0/uerLrpzVedkUh8tGNvaeXpfpuwjKenlSox/2O/BTlZUtEe+JG7s5YhEz608PlAHRA==",
      "license": "MIT",
      "engines": {
        "node": ">=0.6"
      }
    },
    "node_modules/type-is": {
      "version": "1.6.18",
      "resolved": "https://registry.npmjs.org/type-is/-/type-is-1.6.18.tgz",
      "integrity": "sha512-TkRKr9sUTxEH8MdfuCSP7VizJyzRNMjj2J2do2Jr3Kym598JVdEksuzPQCnlFPW4ky9Q+iA+ma9BGm06XQBy8g==",
      "license": "MIT",
      "dependencies": {
        "media-typer": "0.3.0",
        "mime-types": "~2.1.24"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/unpipe": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/unpipe/-/unpipe-1.0.0.tgz",
      "integrity": "sha512-pjy2bYhSsufwWlKwPc+l3cN7+wuJlK6uz0YdJEOlQDbl6jo/YlPi4mb8agUkVC8BF7V8NuzeyPNqRksA3hztKQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/utils-merge": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/utils-merge/-/utils-merge-1.0.1.tgz",
      "integrity": "sha512-pMZTvIkT1d+TFGvDOqodOclx0QWkkgi6Tdoa8gC8ffGAAqz9pzPTZWAybbsHHoED/ztMtkv/VoYTYyShUn81hA==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4.0"
      }
    },
    "node_modules/vary": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/vary/-/vary-1.1.2.tgz",
      "integrity": "sha512-BNGbWLfd0eUPabhkXUVm0j8uuvREyTh5ovRa/dyow/BqAbZJyC+5fU+IzQOzmAKzYqYRAISoRhdQr3eIZ/PXqg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.8"
      }
    }
  }
}
```


---

## `server.js`

```js
'use strict';

const crypto = require('node:crypto');
const path = require('node:path');
const express = require('express');
const {
  STORE,
  CATEGORIES,
  PRODUCTS,
  getCategoryBySlug,
  getProductBySlug,
} = require('./src/catalog');
const {
  getAdminConfig,
  getAdminDiagnostics,
  describeAdminConfigIssue,
  verifyAdminPassword,
  createAdminSession,
  getAdminSession,
  adminSessionCookie,
  clearAdminSessionCookie,
} = require('./src/admin');
const { recordDemoOrder, readDemoOrders, summarizeDemoOrders } = require('./src/demo-orders');

const app = express();
const PUBLIC_DIR = path.join(__dirname, 'public');
const SORT_OPTIONS = new Set(['featured', 'price_asc', 'price_desc', 'name']);
const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 6;
const loginAttempts = new Map();

app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Demo-Store', 'Sriram Hub');
  next();
});

/* --------------------------------- helpers --------------------------------- */

function enrichProduct(product) {
  const category = getCategoryBySlug(product.category);
  return {
    ...product,
    category_name: category ? category.name : product.category,
    discount_percent: Math.round((1 - product.price / product.mrp) * 100),
  };
}

function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: STORE.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function makeDemoOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `DEMO-${datePart}-${randPart}`;
}

function getLoginAttempt(key, now) {
  const entry = loginAttempts.get(key);
  if (!entry) return null;
  if (entry.resetAt <= now) {
    loginAttempts.delete(key);
    return null;
  }
  return entry;
}

function noteFailedLogin(key, now) {
  const current = getLoginAttempt(key, now) || { count: 0, resetAt: now + LOGIN_WINDOW_MS };
  current.count += 1;
  loginAttempts.set(key, current);
  if (loginAttempts.size > 1000) {
    for (const [attemptKey, attempt] of loginAttempts) {
      if (attempt.resetAt <= now) loginAttempts.delete(attemptKey);
    }
  }
  return current;
}

function sendAdminNotConfigured(res) {
  const config = getAdminConfig();
  return res.status(503).json({
    error: describeAdminConfigIssue(config),
    code: 'ADMIN_PANEL_NOT_CONFIGURED',
    admin: getAdminDiagnostics(config),
  });
}

function requireAdmin(req, res, next) {
  res.setHeader('Cache-Control', 'no-store');
  if (!getAdminConfig().configured) {
    return sendAdminNotConfigured(res);
  }
  if (!getAdminSession(req)) {
    return res.status(401).json({ error: 'Admin login required.' });
  }
  return next();
}

function listProducts({ category = '', search = '', sort = 'featured' } = {}) {
  let products = PRODUCTS.map(enrichProduct);

  if (category) {
    products = products.filter((product) => product.category === category);
  }

  if (search) {
    const needle = search.toLowerCase();
    products = products.filter((product) =>
      [product.name, product.description, product.colour, product.category_name, product.material]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    );
  }

  const byName = (a, b) => a.name.localeCompare(b.name);
  const sorters = {
    featured: (a, b) =>
      Number(b.featured) - Number(a.featured) || a.category.localeCompare(b.category) || byName(a, b),
    price_asc: (a, b) => a.price - b.price || byName(a, b),
    price_desc: (a, b) => b.price - a.price || byName(a, b),
    name: byName,
  };

  products.sort(sorters[sort]);
  return products;
}

/* ----------------------------------- API ----------------------------------- */

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    store: STORE.name,
    mode: 'demo',
    products: PRODUCTS.length,
    categories: CATEGORIES.length,
  });
});

// One request gives the SPA-style storefront everything it needs.
app.get('/api/catalog', (req, res) => {
  res.json({
    store: STORE,
    categories: CATEGORIES,
    products: PRODUCTS.map(enrichProduct),
  });
});

// Kept as a small public JSON API for search/filter experiments and tests.
app.get('/api/products', (req, res) => {
  const category = cleanText(req.query.category, 30).toLowerCase();
  const search = cleanText(req.query.search, 80);
  const sort = cleanText(req.query.sort, 20).toLowerCase() || 'featured';

  if (category && !getCategoryBySlug(category)) {
    return res.status(400).json({
      error: `Unknown category "${category}". Try one of: ${CATEGORIES.map((c) => c.slug).join(', ')}.`,
    });
  }
  if (!SORT_OPTIONS.has(sort)) {
    return res.status(400).json({ error: `Unknown sort "${sort}".` });
  }

  const products = listProducts({ category, search, sort });
  return res.json({
    products,
    total: products.length,
    filters: { category: category || null, search: search || null, sort },
  });
});

app.get('/api/products/:slug', (req, res) => {
  const product = getProductBySlug(String(req.params.slug || '').toLowerCase());
  if (!product) return res.status(404).json({ error: 'Product not found' });
  return res.json({ product: enrichProduct(product) });
});

/**
 * Fake checkout.
 * - Recomputes all prices from the server-side catalogue.
 * - Saves only a pretend order summary for the separate demo admin panel.
 * - Creates no real order, reserves no stock, stores no customer data and sets no cookies.
 * - Only cart lines (slug, size, quantity) are accepted.
 */
app.post('/api/checkout', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};

  const unexpectedKey = Object.keys(body).find((key) => key !== 'items');
  if (unexpectedKey) {
    return res.status(400).json({
      error: 'This demo checkout accepts cart items only. Please do not send payment or personal details.',
    });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) {
    return res.status(400).json({ error: 'Your bag is empty.' });
  }
  if (rawItems.length > 50) {
    return res.status(400).json({ error: 'Too many cart lines for a demo order.' });
  }

  const merged = new Map();
  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return res.status(400).json({ error: 'Each cart line must be an object with slug, size and quantity.' });
    }
    const slug = cleanText(raw.slug, 80).toLowerCase();
    const size = cleanText(String(raw.size ?? ''), 10).toUpperCase();
    const quantity = Number(raw.quantity);

    const product = getProductBySlug(slug);
    if (!product) return res.status(400).json({ error: `Unknown product "${slug}".` });
    if (!product.sizes.includes(size)) {
      return res.status(400).json({ error: `Size "${size}" is not available for ${product.name}.` });
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > STORE.max_qty_per_item) {
      return res.status(400).json({
        error: `Quantity for ${product.name} must be a whole number from 1 to ${STORE.max_qty_per_item}.`,
      });
    }

    const key = `${slug}::${size}`;
    const nextQuantity = (merged.get(key)?.quantity || 0) + quantity;
    if (nextQuantity > STORE.max_qty_per_item) {
      return res.status(400).json({
        error: `Combined quantity for ${product.name} (${size}) cannot exceed ${STORE.max_qty_per_item}.`,
      });
    }
    merged.set(key, { product, size, quantity: nextQuantity });
  }

  const items = [];
  let subtotal = 0;
  let itemCount = 0;

  for (const { product, size, quantity } of merged.values()) {
    const lineTotal = product.price * quantity;
    subtotal += lineTotal;
    itemCount += quantity;
    items.push({
      slug: product.slug,
      name: product.name,
      category: product.category,
      category_name: getCategoryBySlug(product.category)?.name || product.category,
      colour: product.colour,
      size,
      quantity,
      unit_price: product.price,
      line_total: lineTotal,
      image: product.image,
    });
  }

  const shipping = subtotal >= STORE.free_shipping_threshold ? 0 : STORE.delivery_fee;
  const total = subtotal + shipping;
  const orderNumber = makeDemoOrderNumber();

  recordDemoOrder({
    order_number: orderNumber,
    created_at: new Date().toISOString(),
    items,
    item_count: itemCount,
    subtotal,
    shipping,
    total,
    currency: STORE.currency,
    currency_symbol: STORE.currency_symbol,
  });

  return res.json({
    ok: true,
    demo: true,
    order_number: orderNumber,
    message: 'Demo order placed! This is a pretend confirmation.',
    notice:
      'No payment was taken, no real order was created and no personal data was stored. This pretend order was added to the local demo admin panel. Sriram Hub is a demo store for example purposes only.',
    summary: {
      items,
      item_count: itemCount,
      subtotal,
      shipping,
      total,
      currency: STORE.currency,
      currency_symbol: STORE.currency_symbol,
      free_shipping_threshold: STORE.free_shipping_threshold,
    },
  });
});

/* ------------------------------- Demo admin API ------------------------------ */

/**
 * Separate demo admin panel API.
 * Password login uses an env-configured password and an HMAC-signed HttpOnly
 * cookie. The order log contains only pretend order summaries (no customer,
 * address, email, phone or payment details) stored locally for this demo.
 */

app.post('/api/admin/login', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const config = getAdminConfig();
  if (!config.configured) {
    return sendAdminNotConfigured(res);
  }

  const now = Date.now();
  const attemptKey = req.ip || req.socket.remoteAddress || 'unknown';
  const attempt = getLoginAttempt(attemptKey, now);
  if (attempt && attempt.count >= LOGIN_MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((attempt.resetAt - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSeconds));
    return res.status(429).json({
      error: `Too many login attempts. Try again in ${Math.max(1, Math.ceil(retryAfterSeconds / 60))} minute(s).`,
    });
  }

  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
  const password = typeof body.password === 'string' ? body.password : '';
  if (!verifyAdminPassword(password)) {
    noteFailedLogin(attemptKey, now);
    return res.status(401).json({ error: 'Incorrect password.' });
  }

  loginAttempts.delete(attemptKey);
  const session = createAdminSession();
  res.setHeader('Set-Cookie', adminSessionCookie(session.token, session.maxAgeSeconds));
  return res.json({ ok: true, demo: true });
});

app.post('/api/admin/logout', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Set-Cookie', clearAdminSessionCookie());
  res.json({ ok: true, demo: true });
});

app.get('/api/admin/orders', requireAdmin, (req, res) => {
  const orders = readDemoOrders();
  res.json({
    ok: true,
    demo: true,
    orders,
    stats: summarizeDemoOrders(orders),
    store: {
      name: STORE.name,
      currency: STORE.currency,
      currency_symbol: STORE.currency_symbol,
    },
  });
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

/* ------------------------------- Static pages ------------------------------- */

app.get(['/admin', '/admin/', '/admin/index.html'], (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.sendFile(path.join(PUBLIC_DIR, 'admin', 'index.html'));
});

app.use(
  express.static(PUBLIC_DIR, {
    extensions: ['html'],
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    },
  })
);

app.use((req, res, next) => {
  if (req.method !== 'GET' || !req.accepts('html')) return next();
  return res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
});

app.use((req, res) => {
  res.status(404).type('text/plain').send('Not found');
});

/* ------------------------------ Error handling ------------------------------ */

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body is too large.' });
  }
  console.error('[server error]', err && err.message ? err.message : err);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'Something went wrong on the demo server.' });
  }
  return res.status(500).type('text/plain').send('Something went wrong.');
});

/* ---------------------------------- Startup --------------------------------- */

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`${STORE.name} demo store running at http://localhost:${port}`);
    console.log('Fake checkout only — no real orders, payments or customer data.');
  });
}

module.exports = app;
// Exported for tests without changing the HTTP API.
module.exports.formatINR = formatINR;
```


---

## `src/catalog.js`

```js
'use strict';

/**
 * Sriram Hub — demo catalogue.
 *
 * This is the single source of truth for the storefront and the API.
 * Every product, price, colour and description here is fictional.
 * Images are generic local SVG illustrations, never real product photos.
 */

const STORE = {
  name: 'Sriram Hub',
  tagline: 'Familiar style. Fictional everything.',
  description:
    'A lighthearted men\'s wear demo store with big sportswear energy and absolutely no real products, orders or payments.',
  demo_notice:
    'Sriram Hub is a demo store for example purposes only. No real products, orders, payments or customer data.',
  currency: 'INR',
  currency_symbol: '₹',
  free_shipping_threshold: 1999,
  delivery_fee: 79,
  max_qty_per_item: 10,
};

const CATEGORIES = [
  {
    slug: 'shirts',
    name: 'Shirts',
    blurb: 'Oxford, linen and evening-ready button-ups for work and weekends.',
  },
  {
    slug: 't-shirts',
    name: 'T-Shirts',
    blurb: 'Easy crew necks, pocket tees and oversized fits for off-duty days.',
  },
  {
    slug: 'jeans',
    name: 'Jeans',
    blurb: 'Straight, slim and relaxed denim cut for everyday wear.',
  },
  {
    slug: 'jackets',
    name: 'Jackets',
    blurb: 'Bombers, denim and windbreakers for whatever the weather is doing.',
  },
];

const PRODUCTS = [
  {
    id: 1,
    slug: 'everyday-oxford-shirt',
    name: 'Everyday Oxford Shirt',
    category: 'shirts',
    price: 1249,
    mrp: 1699,
    colour: 'Sky Blue',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A crisp cotton oxford with a button-down collar and an easy regular fit. The one you reach for on Monday mornings and Saturday brunches.',
    material: '100% cotton oxford',
    fit: 'Regular fit',
    care: 'Machine wash cold, warm iron',
    image: '/images/products/everyday-oxford-shirt.svg',
    featured: true,
  },
  {
    id: 2,
    slug: 'linen-weekend-shirt',
    name: 'Linen Weekend Shirt',
    category: 'shirts',
    price: 1449,
    mrp: 1899,
    colour: 'Warm Sand',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Airy linen-blend shirt with a relaxed camp collar, built for hot afternoons and slow weekends.',
    material: '55% linen, 45% cotton',
    fit: 'Relaxed fit',
    care: 'Gentle machine wash, line dry',
    image: '/images/products/linen-weekend-shirt.svg',
    featured: false,
  },
  {
    id: 3,
    slug: 'midnight-formal-shirt',
    name: 'Midnight Formal Shirt',
    category: 'shirts',
    price: 1399,
    mrp: 1849,
    colour: 'Midnight Navy',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'A clean, dark formal shirt with a sharp collar and covered placket, ready for dinners and big meetings.',
    material: 'Cotton-satin blend',
    fit: 'Tailored fit',
    care: 'Machine wash cold, hang dry',
    image: '/images/products/midnight-formal-shirt.svg',
    featured: true,
  },
  {
    id: 4,
    slug: 'classic-crew-tee',
    name: 'Classic Crew Tee',
    category: 't-shirts',
    price: 549,
    mrp: 749,
    colour: 'Charcoal',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Heavyweight cotton crew neck with a soft hand feel and a shape that holds up wash after wash.',
    material: '100% combed cotton, 220 gsm',
    fit: 'Regular fit',
    care: 'Machine wash cold, tumble dry low',
    image: '/images/products/classic-crew-tee.svg',
    featured: true,
  },
  {
    id: 5,
    slug: 'striped-pocket-tee',
    name: 'Striped Pocket Tee',
    category: 't-shirts',
    price: 649,
    mrp: 849,
    colour: 'Off White',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A soft cotton tee with yarn-dyed stripes and a chest pocket. Quietly better than a plain basic.',
    material: '100% cotton jersey',
    fit: 'Regular fit',
    care: 'Machine wash cold, inside out',
    image: '/images/products/striped-pocket-tee.svg',
    featured: false,
  },
  {
    id: 6,
    slug: 'oversized-print-tee',
    name: 'Oversized Print Tee',
    category: 't-shirts',
    price: 699,
    mrp: 899,
    colour: 'Sage Green',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'Boxy, dropped-shoulder tee in garment-dyed cotton with an abstract Hub chest print. Room to move, easy to style.',
    material: '100% garment-dyed cotton',
    fit: 'Oversized fit',
    care: 'Machine wash cold, line dry',
    image: '/images/products/oversized-print-tee.svg',
    featured: true,
  },
  {
    id: 7,
    slug: 'straight-fit-indigo-jeans',
    name: 'Straight-Fit Indigo Jeans',
    category: 'jeans',
    price: 1649,
    mrp: 2299,
    colour: 'Indigo',
    sizes: ['28', '30', '32', '34', '36', '38'],
    description:
      'Classic straight-leg jeans in mid-weight indigo denim with a comfortable mid-rise and zero fuss.',
    material: '99% cotton, 1% elastane denim',
    fit: 'Straight fit, mid-rise',
    care: 'Machine wash cold, inside out',
    image: '/images/products/straight-fit-indigo-jeans.svg',
    featured: true,
  },
  {
    id: 8,
    slug: 'slim-tapered-black-jeans',
    name: 'Slim Tapered Black Jeans',
    category: 'jeans',
    price: 1749,
    mrp: 2399,
    colour: 'Jet Black',
    sizes: ['28', '30', '32', '34', '36'],
    description:
      'Slim through the thigh and tapered below the knee in stretch black denim that moves with you.',
    material: '92% cotton, 6% polyester, 2% elastane',
    fit: 'Slim tapered fit',
    care: 'Machine wash cold, hang dry',
    image: '/images/products/slim-tapered-black-jeans.svg',
    featured: false,
  },
  {
    id: 9,
    slug: 'relaxed-cargo-denim',
    name: 'Relaxed Cargo Denim',
    category: 'jeans',
    price: 1849,
    mrp: 2499,
    colour: 'Washed Blue',
    sizes: ['30', '32', '34', '36', '38'],
    description:
      'Relaxed denim with roomy cargo pockets and a slightly wider leg. Built for weekends that do not stand still.',
    material: '100% cotton denim',
    fit: 'Relaxed fit, straight leg',
    care: 'Machine wash cold, line dry',
    image: '/images/products/relaxed-cargo-denim.svg',
    featured: true,
  },
  {
    id: 10,
    slug: 'lightweight-bomber-jacket',
    name: 'Lightweight Bomber Jacket',
    category: 'jackets',
    price: 2149,
    mrp: 2899,
    colour: 'Olive',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A light bomber with ribbed trims and a clean zip front. Easy layering from October to February.',
    material: 'Recycled polyester shell, mesh lining',
    fit: 'Regular fit',
    care: 'Machine wash cold, hang dry',
    image: '/images/products/lightweight-bomber-jacket.svg',
    featured: true,
  },
  {
    id: 11,
    slug: 'classic-denim-jacket',
    name: 'Classic Denim Jacket',
    category: 'jackets',
    price: 2249,
    mrp: 2999,
    colour: 'Washed Blue',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A timeless trucker-style denim jacket in washed blue with chest pockets and a relaxed fit.',
    material: '100% cotton denim',
    fit: 'Relaxed fit',
    care: 'Machine wash cold, inside out',
    image: '/images/products/classic-denim-jacket.svg',
    featured: false,
  },
  {
    id: 12,
    slug: 'everyday-windbreaker',
    name: 'Everyday Windbreaker',
    category: 'jackets',
    price: 1949,
    mrp: 2599,
    colour: 'Black',
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'A packable, water-resistant windbreaker with a zip-through front and adjustable hood. Fictional weather protection, real style.',
    material: 'Water-resistant nylon',
    fit: 'Regular fit',
    care: 'Wipe clean or gentle hand wash',
    image: '/images/products/everyday-windbreaker.svg',
    featured: true,
  },
];

function getCategoryBySlug(slug) {
  return CATEGORIES.find((category) => category.slug === slug) || null;
}

function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) || null;
}

module.exports = {
  STORE,
  CATEGORIES,
  PRODUCTS,
  getCategoryBySlug,
  getProductBySlug,
};
```


---

## `src/admin.js`

```js
'use strict';

/**
 * Sriram Hub — demo admin authentication.
 *
 * Stateless password login for the separate /admin panel:
 * - Password comes from ADMIN_PASSWORD (required in production).
 * - Cookie is an HMAC-signed, HttpOnly, SameSite=Strict token (8 hours).
 * - Local development falls back to a clearly labelled demo password.
 * - No accounts, no customer data and no external auth libraries.
 */

const crypto = require('node:crypto');

const ADMIN_COOKIE = 'sriram_admin_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const DEV_PASSWORD = 'sriram-demo-admin';
const DEV_SESSION_SECRET = 'sriram-hub-local-preview-session-secret';
const ADMIN_REQUIREMENTS = Object.freeze({
  ADMIN_PASSWORD: 8,
  ADMIN_SESSION_SECRET: 16,
});

function isProduction(env = process.env) {
  return env.NODE_ENV === 'production';
}

function credentialCheck(value, minLength) {
  if (typeof value !== 'string' || value.length === 0) return 'missing';
  return value.length >= minLength ? 'ok' : 'too_short';
}

function getAdminConfig(env = process.env) {
  const production = isProduction(env);
  const envPassword = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : '';
  const envSecret = typeof env.ADMIN_SESSION_SECRET === 'string' ? env.ADMIN_SESSION_SECRET : '';
  const password = envPassword || (production ? '' : DEV_PASSWORD);
  const sessionSecret = envSecret || (production ? '' : DEV_SESSION_SECRET);
  const checks = {
    ADMIN_PASSWORD: credentialCheck(envPassword, ADMIN_REQUIREMENTS.ADMIN_PASSWORD),
    ADMIN_SESSION_SECRET: credentialCheck(envSecret, ADMIN_REQUIREMENTS.ADMIN_SESSION_SECRET),
  };
  const strongEnough =
    !production ||
    (password.length >= ADMIN_REQUIREMENTS.ADMIN_PASSWORD &&
      sessionSecret.length >= ADMIN_REQUIREMENTS.ADMIN_SESSION_SECRET);
  return {
    configured: Boolean(password && sessionSecret && strongEnough),
    production,
    password,
    sessionSecret,
    cookieName: ADMIN_COOKIE,
    ttlMs: SESSION_TTL_MS,
    usingFallback: !production && (!envPassword || !envSecret),
    checks,
  };
}

/**
 * Non-secret setup details safe to return in an admin API error.
 * Never include the configured values or their exact lengths.
 */
function getAdminDiagnostics(config = getAdminConfig()) {
  return {
    configured: config.configured,
    production: config.production,
    usingFallback: config.usingFallback,
    checks: {
      ADMIN_PASSWORD: config.checks.ADMIN_PASSWORD,
      ADMIN_SESSION_SECRET: config.checks.ADMIN_SESSION_SECRET,
    },
    requirements: {
      ADMIN_PASSWORD: { minLength: ADMIN_REQUIREMENTS.ADMIN_PASSWORD },
      ADMIN_SESSION_SECRET: { minLength: ADMIN_REQUIREMENTS.ADMIN_SESSION_SECRET },
    },
  };
}

function describeAdminConfigIssue(config = getAdminConfig()) {
  const problems = [];
  for (const name of ['ADMIN_PASSWORD', 'ADMIN_SESSION_SECRET']) {
    const state = config.checks[name];
    const minLength = ADMIN_REQUIREMENTS[name];
    if (state === 'missing') {
      problems.push(`${name} is not visible to this deployment`);
    } else if (state === 'too_short') {
      problems.push(`${name} is shorter than the required ${minLength} characters`);
    }
  }
  const detail = problems.length > 0 ? problems.join('; ') : 'admin configuration is invalid';
  return `Admin panel is not configured on this deployment: ${detail}. Update ADMIN_PASSWORD (8+ characters) and/or ADMIN_SESSION_SECRET (16+ characters) in the hosting project's environment variables for this deployment target, then redeploy.`;
}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

function verifyAdminPassword(input, env = process.env) {
  const config = getAdminConfig(env);
  if (!config.configured || typeof input !== 'string' || input.length === 0) return false;
  return crypto.timingSafeEqual(sha256(input), sha256(config.password));
}

function signPayload(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

function createAdminSession(env = process.env, now = Date.now()) {
  const config = getAdminConfig(env);
  if (!config.configured) throw new Error('Admin authentication is not configured');
  const payload = Buffer.from(JSON.stringify({ v: 1, exp: now + config.ttlMs }), 'utf8').toString('base64url');
  const token = `${payload}.${signPayload(payload, config.sessionSecret)}`;
  return { token, maxAgeSeconds: Math.floor(config.ttlMs / 1000) };
}

function verifyAdminSession(token, env = process.env, now = Date.now()) {
  const config = getAdminConfig(env);
  if (!config.configured || typeof token !== 'string') return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;

  const expected = Buffer.from(signPayload(payload, config.sessionSecret), 'utf8');
  const given = Buffer.from(signature, 'utf8');
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return false;

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return Boolean(data) && data.v === 1 && Number.isFinite(data.exp) && data.exp > now;
  } catch {
    return false;
  }
}

function parseCookies(header) {
  const cookies = {};
  if (typeof header !== 'string' || !header) return cookies;
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index < 1) continue;
    const name = part.slice(0, index).trim();
    const rawValue = part.slice(index + 1).trim();
    if (!name) continue;
    try {
      cookies[name] = decodeURIComponent(rawValue);
    } catch {
      cookies[name] = rawValue;
    }
  }
  return cookies;
}

function getAdminSession(req, env = process.env) {
  const config = getAdminConfig(env);
  if (!config.configured) return false;
  const cookies = parseCookies(req.headers.cookie || '');
  return verifyAdminSession(cookies[config.cookieName], env);
}

function adminSessionCookie(token, maxAgeSeconds, env = process.env) {
  const config = getAdminConfig(env);
  const secure = config.production ? '; Secure' : '';
  return `${config.cookieName}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAgeSeconds}${secure}`;
}

function clearAdminSessionCookie(env = process.env) {
  const config = getAdminConfig(env);
  const secure = config.production ? '; Secure' : '';
  return `${config.cookieName}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

module.exports = {
  ADMIN_COOKIE,
  SESSION_TTL_MS,
  DEV_PASSWORD,
  ADMIN_REQUIREMENTS,
  getAdminConfig,
  getAdminDiagnostics,
  describeAdminConfigIssue,
  verifyAdminPassword,
  createAdminSession,
  verifyAdminSession,
  parseCookies,
  getAdminSession,
  adminSessionCookie,
  clearAdminSessionCookie,
};
```


---

## `src/demo-orders.js`

```js
'use strict';

/**
 * Sriram Hub — local demo order log for the separate demo admin panel.
 *
 * Stores only pretend order summaries (order number, items, quantities and
 * fictional amounts) in a local JSON file. No customer, contact, address or
 * payment details are ever accepted or written. The file is gitignored.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
// Vercel's deployment filesystem is read-only; /tmp is writable but ephemeral.
const DEFAULT_ORDERS_FILE = process.env.VERCEL
  ? path.join(os.tmpdir(), 'sriram-hub-demo-orders.json')
  : path.join(ROOT, 'storage', 'demo-orders.json');
const MAX_SAVED_ORDERS = 200;

function getOrdersFile() {
  const configured = typeof process.env.DEMO_ORDERS_FILE === 'string' ? process.env.DEMO_ORDERS_FILE.trim() : '';
  return configured ? path.resolve(configured) : DEFAULT_ORDERS_FILE;
}

function isStoredOrder(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      typeof value.order_number === 'string' &&
      Array.isArray(value.items) &&
      Number.isFinite(value.total) &&
      Number.isFinite(value.subtotal)
  );
}

function readDemoOrders() {
  const file = getOrdersFile();
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isStoredOrder).slice(0, MAX_SAVED_ORDERS);
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    console.warn(`[demo-orders] Could not read ${path.basename(file)}: ${error.message}`);
    return [];
  }
}

function writeDemoOrders(orders) {
  const file = getOrdersFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tempFile = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempFile, `${JSON.stringify(orders, null, 2)}\n`, 'utf8');
  fs.renameSync(tempFile, file);
}

function recordDemoOrder(order) {
  if (!isStoredOrder(order)) throw new Error('Cannot save an invalid demo order');
  const record = {
    order_number: order.order_number,
    created_at: typeof order.created_at === 'string' ? order.created_at : new Date().toISOString(),
    demo: true,
    items: order.items.map((item) => ({
      slug: item.slug,
      name: item.name,
      category: item.category,
      category_name: item.category_name,
      colour: item.colour,
      size: item.size,
      quantity: item.quantity,
      unit_price: item.unit_price,
      line_total: item.line_total,
      image: item.image,
    })),
    item_count: order.item_count,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    currency: order.currency,
    currency_symbol: order.currency_symbol,
  };
  const orders = [record, ...readDemoOrders()].slice(0, MAX_SAVED_ORDERS);
  writeDemoOrders(orders);
  return record;
}

function summarizeDemoOrders(orders) {
  const list = Array.isArray(orders) ? orders : [];
  const orderCount = list.length;
  const revenue = list.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const itemsSold = list.reduce((sum, order) => sum + (Number(order.item_count) || 0), 0);
  return {
    order_count: orderCount,
    pretend_revenue: revenue,
    items_sold: itemsSold,
    average_order: orderCount ? Math.round(revenue / orderCount) : 0,
    max_saved_orders: MAX_SAVED_ORDERS,
  };
}

module.exports = {
  DEFAULT_ORDERS_FILE,
  MAX_SAVED_ORDERS,
  getOrdersFile,
  readDemoOrders,
  recordDemoOrder,
  summarizeDemoOrders,
};
```


---

## `api/index.js`

```js
const app = require('../server');

// Vercel serverless entry point. vercel.json rewrites requests here so the
// Express app serves the API and the static storefront from public/.
module.exports = app;
```


---

## `vercel.json`

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/index.js": {
      "includeFiles": "public/**"
    }
  },
  "rewrites": [
    { "source": "/(.*)", "destination": "/api" }
  ]
}
```


---

## `.env.example`

```dotenv
# Sriram Hub demo settings
# Copy the variable names you need into your shell or hosting dashboard.
# This file is not loaded automatically, and values are intentionally blank.
PORT=3000

# Separate demo admin panel (/admin). Both values are required in production:
#   ADMIN_PASSWORD         at least 8 characters
#   ADMIN_SESSION_SECRET   at least 16 characters (a long random string)
ADMIN_PASSWORD=
ADMIN_SESSION_SECRET=

# Optional: local JSON file for pretend order summaries shown in the demo admin.
# DEMO_ORDERS_FILE=storage/demo-orders.json
```


---

## `.gitignore`

```gitignore
node_modules/
.env
data/
storage/
*.log
```


---

## `scripts/build.js`

```js
#!/usr/bin/env node
'use strict';

/**
 * Sriram Hub — build verification.
 *
 * No bundler is needed for this demo, so `npm run build` runs a fast, explicit
 * verification pass instead: catalogue data, local assets, page links, JS
 * syntax, CSS sanity and a final content scan for leftover legacy material.
 *
 * Optional: BUILD_QUIET=1 node scripts/build.js (errors and summary only)
 */

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const QUIET = process.env.BUILD_QUIET === '1';

const errors = [];
let passed = 0;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function check(name, fn) {
  try {
    fn();
    passed += 1;
    if (!QUIET) console.log(`  ok   ${name}`);
  } catch (error) {
    errors.push(`${name}: ${error.message}`);
    if (!QUIET) console.log(`  FAIL ${name}\n       ${error.message}`);
  }
}

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function exists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function walk(dir, filter, output = []) {
  if (!fs.existsSync(dir)) return output;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filter, output);
    else if (!filter || filter(full)) output.push(full);
  }
  return output;
}

/* ------------------------------- 1. Catalogue ------------------------------- */

const { STORE, CATEGORIES, PRODUCTS } = require('../src/catalog');
const pkg = JSON.parse(read('package.json'));

const expectedCategories = [
  ['shirts', 'Shirts'],
  ['t-shirts', 'T-Shirts'],
  ['jeans', 'Jeans'],
  ['jackets', 'Jackets'],
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srirammurthi0424' },
  { label: 'Discord', href: 'https://discord.com/channels/1585600795511095492/1585600796668727398' },
  { label: 'YouTube', href: 'https://www.youtube.com/@cartoonnetwork-tamil' },
];
const CONTACT_EMAIL = 'srirammurthi2007@gmail.com';

check('package metadata', () => {
  assert(pkg.name === 'sriram-hub', `package name should be "sriram-hub", got "${pkg.name}"`);
  assert(pkg.scripts && pkg.scripts.build, 'package.json must define a build script');
  assert(pkg.scripts && pkg.scripts.test, 'package.json must define a test script');
  assert(pkg.scripts && pkg.scripts.start, 'package.json must define a start script');
  const deps = Object.keys(pkg.dependencies || {});
  assert(deps.length === 1 && deps[0] === 'express', `expected express as the only runtime dependency, got: ${deps.join(', ')}`);
});

check('store identity and demo notice', () => {
  assert(STORE.name === 'Sriram Hub', `store name should be "Sriram Hub", got "${STORE.name}"`);
  assert(typeof STORE.demo_notice === 'string' && STORE.demo_notice.length > 30, 'demo_notice is missing');
  assert(/demo store/i.test(STORE.demo_notice), 'demo_notice should call Sriram Hub a demo store');
  assert(/example purposes only/i.test(STORE.demo_notice), 'demo_notice should say "for example purposes only"');
  assert(STORE.currency === 'INR' && STORE.currency_symbol === '₹', 'currency metadata is missing');
  assert(Number(STORE.free_shipping_threshold) > 0 && Number(STORE.delivery_fee) > 0, 'delivery settings are invalid');
});

check('four menswear categories', () => {
  assert(CATEGORIES.length === 4, `expected 4 categories, got ${CATEGORIES.length}`);
  expectedCategories.forEach(([slug, name], index) => {
    const category = CATEGORIES[index];
    assert(category && category.slug === slug, `category ${index + 1} should be ${slug}`);
    assert(category.name === name, `category ${slug} should be named ${name}`);
    assert(typeof category.blurb === 'string' && category.blurb.length >= 20, `category ${slug} needs a blurb`);
  });
});

check('catalogue contains 2–3 fake products per category', () => {
  const total = PRODUCTS.length;
  assert(total >= 8 && total <= 12, `expected 8–12 demo products, got ${total}`);
  for (const [slug] of expectedCategories) {
    const count = PRODUCTS.filter((product) => product.category === slug).length;
    assert(count >= 2 && count <= 3, `category ${slug} should have 2–3 products, got ${count}`);
  }
});

check('every product is complete and fictional', () => {
  const ids = new Set();
  const slugs = new Set();
  const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  for (const product of PRODUCTS) {
    const label = product && product.slug ? product.slug : '(missing slug)';
    assert(Number.isInteger(product.id) && product.id > 0, `${label}: id must be a positive integer`);
    assert(!ids.has(product.id), `${label}: duplicate id ${product.id}`);
    ids.add(product.id);

    assert(typeof product.slug === 'string' && slugPattern.test(product.slug), `${label}: invalid slug`);
    assert(!slugs.has(product.slug), `${label}: duplicate slug`);
    slugs.add(product.slug);

    assert(typeof product.name === 'string' && product.name.length >= 4, `${label}: name is too short`);
    assert(expectedCategories.some(([slug]) => slug === product.category), `${label}: unknown category "${product.category}"`);
    assert(Number.isFinite(product.price) && product.price > 0, `${label}: price must be a positive number`);
    assert(Number.isFinite(product.mrp) && product.mrp > product.price, `${label}: mrp should be a pretend original price above price`);
    assert(typeof product.description === 'string' && product.description.length >= 40, `${label}: description is too short`);
    assert(typeof product.colour === 'string' && product.colour.length >= 2, `${label}: colour is missing`);
    assert(Array.isArray(product.sizes) && product.sizes.length >= 3, `${label}: needs at least three sizes`);
    assert(new Set(product.sizes).size === product.sizes.length, `${label}: duplicate sizes`);
    assert(product.sizes.every((size) => typeof size === 'string' && size.length >= 1 && size.length <= 4), `${label}: invalid size value`);
    assert(typeof product.material === 'string' && product.material.length >= 4, `${label}: material is missing`);
    assert(typeof product.fit === 'string' && product.fit.length >= 3, `${label}: fit is missing`);
    assert(typeof product.care === 'string' && product.care.length >= 6, `${label}: care note is missing`);
    assert(typeof product.featured === 'boolean', `${label}: featured flag must be boolean`);
    assert(product.image === `/images/products/${product.slug}.svg`, `${label}: image should be /images/products/${product.slug}.svg`);
  }
});

/* --------------------------------- 2. Assets -------------------------------- */

check('local placeholder illustrations exist', () => {
  assert(exists('public/images/logo.svg'), 'public/images/logo.svg is missing');
  const productFiles = fs.readdirSync(path.join(PUBLIC, 'images', 'products'));
  for (const product of PRODUCTS) {
    const filename = `${product.slug}.svg`;
    assert(productFiles.includes(filename), `missing illustration ${filename}`);
    const content = fs.readFileSync(path.join(PUBLIC, 'images', 'products', filename), 'utf8');
    assert(content.includes('<svg') && content.includes('viewBox="0 0 600 750"'), `${filename} is not a 600x750 SVG`);
    assert(content.length > 500, `${filename} looks empty`);
  }
  const disallowed = productFiles.filter((name) => !name.endsWith('.svg'));
  assert(disallowed.length === 0, `unexpected non-SVG files in product images: ${disallowed.join(', ')}`);
});

/* ---------------------------------- 3. Pages --------------------------------- */

const REQUIRED_PAGES = [
  'index.html',
  'shop.html',
  'product.html',
  'cart.html',
  'checkout.html',
  'order-success.html',
  '404.html',
];

const pageLinks = new Map();

check('required pages exist and include shared chrome', () => {
  for (const page of REQUIRED_PAGES) {
    const file = path.join(PUBLIC, page);
    assert(fs.existsSync(file), `missing page public/${page}`);
    const html = fs.readFileSync(file, 'utf8');
    assert(/^<!doctype html>/i.test(html.trimStart()), `${page}: missing doctype`);
    assert(/<title>[^<]*Sriram Hub[^<]*<\/title>/i.test(html), `${page}: title must mention Sriram Hub`);
    assert(/<meta name="viewport"/i.test(html), `${page}: missing viewport meta`);
    assert(/class="demo-banner"/i.test(html) && /example purposes only/i.test(html), `${page}: missing demo banner text`);
    assert(/id="site-header"/.test(html) && /id="site-footer"/.test(html), `${page}: missing header/footer mount points`);
    assert(/href="\/css\/styles\.css"/.test(html), `${page}: missing stylesheet link`);
    assert(/<script src="\/js\/app\.js" defer><\/script>/.test(html), `${page}: missing deferred app.js script`);
    assert(/class="skip-link"/.test(html), `${page}: missing skip link`);
    assert(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), `${page}: inline scripts are not allowed`);
    assert(!/\son[a-z]+\s*=/i.test(html), `${page}: inline event handlers are not allowed`);
    pageLinks.set(page, html);
  }
});

check('all local page links, actions and assets resolve', () => {
  const attributePattern = /\b(?:href|src|action)="([^"]+)"/g;
  for (const [page, html] of pageLinks.entries()) {
    for (const match of html.matchAll(attributePattern)) {
      const raw = match[1].trim();
      if (!raw || raw.startsWith('#') || raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('data:')) {
        continue;
      }
      assert(raw.startsWith('/'), `${page}: relative URL "${raw}" should start with "/"`);
      const clean = raw.split('#')[0].split('?')[0];
      const target = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
      assert(!target.includes('..'), `${page}: unsafe link "${raw}"`);
      assert(fs.existsSync(path.join(PUBLIC, target)), `${page}: broken local reference "${raw}" (expected public/${target})`);
    }
  }
});

check('stylesheet and runtime script exist', () => {
  const css = read('public/css/styles.css');
  const js = read('public/js/app.js');
  assert(css.length > 4000, 'styles.css looks too small');
  assert(css.includes('.demo-banner') && css.includes('@media (max-width:'), 'styles.css must style the demo banner and responsive layouts');
  assert((css.match(/{/g) || []).length === (css.match(/}/g) || []).length, 'styles.css has unbalanced braces');
  assert(!/@import\s+url\(\s*['"]?https?:/i.test(css), 'styles.css must not import external styles');
  assert(js.includes('Sriram Hub') && js.includes('/api/catalog') && js.includes('/api/checkout'), 'app.js is missing expected storefront wiring');
  const externalUrls = js.match(/https?:\/\/[^\s"'`<>]+/gi) || [];
  const unexpectedUrls = externalUrls.filter((url) => !SOCIAL_LINKS.some((link) => link.href === url));
  assert(unexpectedUrls.length === 0, `app.js references unexpected external URLs: ${unexpectedUrls.join(', ')}`);
});

check('footer note requirement is wired', () => {
  const js = read('public/js/app.js');
  assert(js.includes('footer-demo-note'), 'app.js should render a dedicated footer demo note');
  assert(js.includes('state.store.demo_notice'), 'footer demo note should use the store demo_notice text');
});

check('footer social icon links are exact and open in a new tab', () => {
  const js = read('public/js/app.js');
  const css = read('public/css/styles.css');
  const externalHrefs = [...js.matchAll(/href:\s*'(https?:\/\/[^']+)'/g)].map((match) => match[1]);
  assert(
    JSON.stringify(externalHrefs) === JSON.stringify(SOCIAL_LINKS.map((link) => link.href)),
    'external links should be exactly the existing LinkedIn, Discord and YouTube URLs'
  );
  for (const link of SOCIAL_LINKS) {
    assert(js.includes(`label: '${link.label}'`), `missing ${link.label} label`);
  }
  assert(js.includes('socialLinksMarkup()'), 'footer should render the social links helper');
  assert(js.includes('class="social-links"'), 'footer should contain the social links list');
  assert(js.includes('target="_blank"') && js.includes('rel="noopener noreferrer"'), 'social links must open in a new tab safely');
  assert(js.includes('(opens in a new tab)'), 'social links should mention that they open in a new tab');
  assert(js.includes('class="social-link"'), 'social links should be icon links');
  const iconCount = (
    js.match(/viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"/g) || []
  ).length;
  assert(iconCount === 3, `expected 3 social icons, found ${iconCount}`);
  assert(css.includes('.footer-socials') && css.includes('.social-links') && css.includes('.social-link'), 'styles.css should style the footer social icons');
  const responsive = /@media\s*\(max-width:\s*940px\)\s*\{[\s\S]*?\.footer-bottom\s*\{[^}]*flex-direction:\s*column/i.test(css);
  assert(responsive, 'footer social row should stack neatly on narrow screens');
});

check('footer shows the contact email and drops the framework credit', () => {
  const js = read('public/js/app.js');
  const css = read('public/css/styles.css');
  assert(js.includes(`CONTACT_EMAIL = '${CONTACT_EMAIL}'`), 'app.js should define the contact email');
  assert(js.includes('contactEmailMarkup()'), 'footer should render the contact email helper');
  assert(js.includes('class="footer-email"'), 'contact email should be a styled link');
  assert(js.includes('href="mailto:${escapeHtml(CONTACT_EMAIL)}"'), 'contact email link should use mailto');
  assert(js.includes('<span>${escapeHtml(CONTACT_EMAIL)}</span>'), 'contact email address should be visible text');
  assert(js.includes('aria-label="Email Sriram Hub at ${escapeHtml(CONTACT_EMAIL)}"'), 'contact email needs an accessible label');
  assert(css.includes('.footer-contact') && css.includes('.footer-email'), 'styles.css should style the contact email');
  assert(!js.includes('footer-built'), 'footer framework credit should be removed');
  assert(!/Built with Node\.js\s*\+\s*Express/i.test(js), 'footer should not mention Built with Node.js + Express');
  assert(js.includes('href="/admin"'), 'storefront footer should link to the separate admin panel');
});

check('separate admin panel page and assets exist', () => {
  const html = read('public/admin/index.html');
  assert(/^<!doctype html>/i.test(html.trimStart()), 'admin page: missing doctype');
  assert(/<title>[^<]*Admin[^<]*Sriram Hub[^<]*<\/title>/i.test(html), 'admin page: title must mention Admin and Sriram Hub');
  assert(/<meta name="viewport"/i.test(html), 'admin page: missing viewport meta');
  assert(/<meta name="robots" content="noindex, nofollow"/i.test(html), 'admin page: must be noindex');
  assert(/href="\/admin\/admin\.css"/.test(html), 'admin page: missing admin stylesheet');
  assert(/<script src="\/admin\/admin\.js" defer><\/script>/.test(html), 'admin page: missing deferred admin script');
  assert(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), 'admin page: inline scripts are not allowed');
  assert(!/\son[a-z]+\s*=/i.test(html), 'admin page: inline event handlers are not allowed');
  assert(html.includes('id="login-form"') && html.includes('id="admin-app"'), 'admin page: login and dashboard views must exist');
  assert(html.includes('id="stat-revenue"') && html.includes('id="orders-content"'), 'admin page: summary and orders areas must exist');

  const attributePattern = /\b(?:href|src)="([^"]+)"/g;
  for (const match of html.matchAll(attributePattern)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith('#') || /^(?:https?:|mailto:|tel:|data:)/i.test(raw)) continue;
    assert(raw.startsWith('/'), `admin page: relative URL "${raw}" should start with "/"`);
    const clean = raw.split('#')[0].split('?')[0];
    let target = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
    if (target === 'admin' || target === 'admin/') target = 'admin/index.html';
    assert(!target.includes('..'), `admin page: unsafe link "${raw}"`);
    assert(exists(path.join('public', target)), `admin page: broken local reference "${raw}"`);
  }

  const adminCss = read('public/admin/admin.css');
  assert(adminCss.length > 4000, 'public/admin/admin.css looks too small');
  assert((adminCss.match(/{/g) || []).length === (adminCss.match(/}/g) || []).length, 'public/admin/admin.css has unbalanced braces');
  assert(!/@import\s+url\(\s*['"]?https?:/i.test(adminCss) && !/url\(\s*['"]?https?:/i.test(adminCss), 'admin CSS must not load remote assets');
  assert(adminCss.includes('.login-view') && adminCss.includes('.admin-shell') && adminCss.includes('@media (max-width: 720px)'), 'admin CSS should cover login, dashboard and mobile layouts');

  const adminJs = read('public/admin/admin.js');
  assert(adminJs.includes('/api/admin/login') && adminJs.includes('/api/admin/logout') && adminJs.includes('/api/admin/orders'), 'admin.js is missing admin API wiring');
  assert(!/https?:\/\//i.test(adminJs), 'admin.js must not call external URLs');
  assert(exists('src/admin.js') && exists('src/demo-orders.js'), 'admin auth and demo order modules are missing');
  assert(/^storage\/$/m.test(read('.gitignore')), 'storage/ directory should be gitignored');
});

check('demo admin API, auth and order recording are wired', () => {
  const server = read('server.js');
  assert(server.includes("app.post('/api/admin/login'"), 'missing admin login route');
  assert(server.includes("app.post('/api/admin/logout'"), 'missing admin logout route');
  assert(server.includes("app.get('/api/admin/orders', requireAdmin"), 'admin orders route must require login');
  assert(server.includes("app.get(['/admin', '/admin/', '/admin/index.html']"), 'missing separate /admin page route');
  assert(server.includes('recordDemoOrder({'), 'checkout should record the pretend order summary for the admin panel');
  const auth = read('src/admin.js');
  assert(auth.includes('HttpOnly') && auth.includes('SameSite=Strict'), 'admin cookie must be HttpOnly and SameSite=Strict');
  assert(auth.includes("env.ADMIN_PASSWORD") && auth.includes('env.ADMIN_SESSION_SECRET'), 'admin auth should read credentials from environment variables');
  assert(auth.includes('createHmac') && auth.includes('timingSafeEqual'), 'admin auth should use signed sessions and timing-safe comparisons');
  assert(auth.includes("env.NODE_ENV === 'production'"), 'admin auth should distinguish production from local preview');
  assert(auth.includes('describeAdminConfigIssue') && auth.includes('getAdminDiagnostics'), 'admin auth should describe configuration problems without exposing values');
  assert(server.includes('function sendAdminNotConfigured') && server.includes('admin: getAdminDiagnostics(config)'), 'admin 503 responses should include non-secret configuration diagnostics');
  const envExample = read('.env.example');
  assert(/^ADMIN_PASSWORD=\s*$/m.test(envExample) && /^ADMIN_SESSION_SECRET=\s*$/m.test(envExample), '.env.example must leave admin values blank so known placeholders are never copied into production');
  assert(envExample.includes('at least 8 characters') && envExample.includes('at least 16 characters'), '.env.example should document the admin minimum lengths');
});

/* ------------------------------ 4. Server & syntax --------------------------- */

const JS_FILES = [
  'server.js',
  'src/catalog.js',
  'src/admin.js',
  'src/demo-orders.js',
  'scripts/build.js',
  'tests/api-smoke.js',
  'public/js/app.js',
  'public/admin/admin.js',
  'api/index.js',
];

check('JavaScript syntax', () => {
  for (const file of JS_FILES) {
    assert(exists(file), `missing JS file ${file}`);
    try {
      execFileSync(process.execPath, ['--check', path.join(ROOT, file)], { stdio: 'pipe' });
    } catch (error) {
      const detail = String(error.stderr || error.message).split(/\r?\n/).slice(0, 4).join(' ');
      throw new Error(`${file} failed syntax check: ${detail}`);
    }
  }
});

/* ------------------------------- 5. Content scan ----------------------------- */

const forbidden = [
  { label: 'old store name', pattern: /\bSriram Store\b|sriram-store|sriram_store|Grab\s*&\s*Go|Gran\s*&\s*Go|grab-and-go|gran_and_go/gi },
  { label: 'legacy product codes', pattern: /\bGG-(?:CL|GR|Page)\b/gi },
  { label: 'food or grocery references', pattern: /\bgrocer(?:y|ies)\b|\bpantry\b|\bvegetables?\b|\batta\b|\bghee\b|\bAmul\b|\bAashirvaad\b|\bBritannia\b|\bCadbury\b|\bHaldiram\b|\bBisleri\b|\bSaffola\b|\bPatanjali\b|\bNestle\b|\bParle\b|\bKurkure\b|\bMaggi\b|\bDettol\b|\bColgate\b|\bHarpic\b|\bBingo\b/gi },
  { label: 'real brand or sportswear names', pattern: /\b(?:Nike|Adidas|Puma|Reebok|Levi'?s|Zara|Uniqlo|Gucci|Prada|H&M|Under Armour|New Balance|Skechers)\b/gi },
  { label: 'legacy real-payment flows', pattern: /payment_methods?|upi_enabled|card_enabled|cod_enabled|\b(?:razorpay|stripe|paypal)\b|Cash on Delivery|\bCOD\b/g },
  { label: 'legacy storefront auth or order routes', pattern: /\/api\/auth|\/api\/orders|\/api\/wishlist|\/api\/addresses|admin-login|\bJWT\b|bcrypt|localStorage\.(?!getItem|setItem)/gi },
  { label: 'old personal contact details', pattern: /srirammurthi|99949\s*63651|cartoonnetwork/gi },
];

check('no legacy brand, grocery, real-product or real-shopper content remains', () => {
  const scanFiles = [
    'server.js',
    'src/catalog.js',
    'src/admin.js',
    'src/demo-orders.js',
    'README.md',
    '.env.example',
    'package.json',
    'vercel.json',
    'api/index.js',
    ...walk(path.join(PUBLIC), (file) => /\.(?:html|css|js|svg)$/i.test(file)),
  ];

  for (const file of scanFiles) {
    if (!fs.existsSync(file)) continue;
    const relative = path.relative(ROOT, file).replace(/\\/g, '/');
    let text = fs.readFileSync(file, 'utf8');
    // The exact social profile URLs and requested contact email are allowed in
    // the footer; ignore only those values so their handles do not trip the
    // unrelated contact-details rule.
    for (const link of SOCIAL_LINKS) text = text.split(link.href).join('');
    text = text.split(CONTACT_EMAIL).join('');
    for (const rule of forbidden) {
      rule.pattern.lastIndex = 0;
      const match = rule.pattern.exec(text);
      if (match) {
        const lineNumber = text.slice(0, match.index).split(/\r?\n/).length;
        throw new Error(`${relative}:${lineNumber} contains ${rule.label}: "${match[0]}"`);
      }
    }
  }
});

check('legacy private, auth and grocery files are gone', () => {
  const gone = [
    'private',
    'public/admin-login.html',
    'public/login.html',
    'public/register.html',
    'public/orders.html',
    'public/profile.html',
    'public/wishlist.html',
    'public/contact.html',
    'public/unauthorized.html',
    'public/css/admin.css',
    'public/css/pages.css',
    'src/routes',
    'src/db',
    'data/image-credits.json',
    'data/image-fetch.log',
  ];
  const leftover = gone.filter((relativePath) => fs.existsSync(path.join(ROOT, relativePath)));
  assert(leftover.length === 0, `legacy paths still present: ${leftover.join(', ')}`);
});

/* ---------------------------------- Summary --------------------------------- */

if (errors.length > 0) {
  console.error(`\nBuild failed — ${errors.length} check(s) failed, ${passed} passed.`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `\nSriram Hub build passed — ${passed} checks. ${CATEGORIES.length} categories, ${PRODUCTS.length} fake products, ${REQUIRED_PAGES.length} storefront pages + separate admin panel, 0 warnings.`
);
```


---

## `tests/api-smoke.js`

```js
#!/usr/bin/env node
'use strict';

/**
 * Sriram Hub — API & storefront smoke test.
 *
 * Boots the Express app on a random local port (unless BASE_URL is supplied),
 * verifies the public catalogue API, static pages/assets, the fake checkout and
 * the separate demo admin login/order log, then shuts the server down. Local
 * runs use a temporary JSON file for demo order summaries; no database or real
 * customer data is used.
 *
 * Usage: npm run test:api   (or: npm test)
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

const IS_LOCAL = !process.env.BASE_URL;
const TEST_ADMIN_PASSWORD = 'test-admin-password-123';
const TEST_ADMIN_SECRET = 'test-admin-session-secret-0123456789';
const TEST_ORDERS_FILE = path.join(os.tmpdir(), `sriram-hub-test-orders-${process.pid}-${Date.now()}.json`);

if (IS_LOCAL) {
  process.env.ADMIN_PASSWORD = TEST_ADMIN_PASSWORD;
  process.env.ADMIN_SESSION_SECRET = TEST_ADMIN_SECRET;
  process.env.DEMO_ORDERS_FILE = TEST_ORDERS_FILE;
}

const app = require('../server');
const { STORE, CATEGORIES, PRODUCTS } = require('../src/catalog');

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const CATALOG_URL = '/api/catalog';
const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srirammurthi0424' },
  { label: 'Discord', href: 'https://discord.com/channels/1585600795511095492/1585600796668727398' },
  { label: 'YouTube', href: 'https://www.youtube.com/@cartoonnetwork-tamil' },
];
const CONTACT_EMAIL = 'srirammurthi2007@gmail.com';
const checks = [];
let baseUrl = '';
let localServer = null;

function check(name, fn) {
  checks.push({ name, fn });
}

async function get(pathname, options = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, options);
  const text = await response.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  return { response, status: response.status, headers: response.headers, data, text };
}

function postJson(pathname, body, headers = {}) {
  return get(pathname, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

/* ---------------------------------- Checks ---------------------------------- */

check('GET /api/health reports the demo store', async () => {
  const { status, data } = await get('/api/health');
  assert.equal(status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.store, 'Sriram Hub');
  assert.equal(data.mode, 'demo');
  assert.equal(data.products, PRODUCTS.length);
  assert.equal(data.categories, CATEGORIES.length);
});

check('GET /api/catalog returns store, 4 categories and 12 fake products', async () => {
  const { status, data } = await get(CATALOG_URL);
  assert.equal(status, 200);
  assert.equal(data.store.name, 'Sriram Hub');
  assert.match(data.store.demo_notice, /demo store for example purposes only/i);
  assert.deepEqual(
    data.categories.map((category) => category.slug),
    ['shirts', 't-shirts', 'jeans', 'jackets']
  );
  assert.deepEqual(
    data.categories.map((category) => category.name),
    ['Shirts', 'T-Shirts', 'Jeans', 'Jackets']
  );
  assert.equal(data.products.length, 12);
  for (const category of data.categories) {
    const count = data.products.filter((product) => product.category === category.slug).length;
    assert.ok(count >= 2 && count <= 3, `${category.slug} has ${count} products`);
  }
  for (const product of data.products) {
    assert.equal(typeof product.name, 'string');
    assert.ok(product.name.length >= 4);
    assert.ok(Number.isFinite(product.price) && product.price > 0);
    assert.ok(Number.isFinite(product.mrp) && product.mrp > product.price);
    assert.ok(Array.isArray(product.sizes) && product.sizes.length >= 3);
    assert.ok(typeof product.description === 'string' && product.description.length >= 40);
    assert.ok(typeof product.image === 'string' && product.image.endsWith('.svg'));
    assert.ok(typeof product.category_name === 'string' && product.category_name.length > 0);
    assert.ok(Number.isInteger(product.discount_percent) && product.discount_percent > 0);
    assert.ok(!('stock' in product) && !('reviews' in product), 'demo products should not carry sales/stock data');
  }
});

check('every product illustration is served locally as SVG', async () => {
  for (const product of PRODUCTS) {
    const filePath = path.join(PUBLIC_DIR, product.image.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(filePath), `missing file for ${product.image}`);
    const { status, headers, text } = await get(product.image);
    assert.equal(status, 200, product.image);
    assert.match(headers.get('content-type') || '', /image\/svg\+xml/);
    assert.ok(text.includes('<svg') && text.includes('viewBox="0 0 600 750"'));
    assert.ok(text.includes('SRIRAM HUB'), 'illustration should carry the demo label');
  }
  const logo = await get('/images/logo.svg');
  assert.equal(logo.status, 200);
  assert.match(logo.headers.get('content-type') || '', /image\/svg\+xml/);
});

check('storefront pages and assets are served', async () => {
  const pages = [
    ['/', 'Sriram Hub — Men\'s Wear Demo Store'],
    ['/index.html', 'Sriram Hub'],
    ['/shop.html', 'Shop Men\'s Wear — Sriram Hub'],
    ['/product.html', 'Product — Sriram Hub'],
    ['/cart.html', 'Your Bag — Sriram Hub'],
    ['/checkout.html', 'Demo Checkout — Sriram Hub'],
    ['/order-success.html', 'Demo Order Placed — Sriram Hub'],
    ['/404.html', 'Page Not Found — Sriram Hub'],
  ];
  for (const [pathname, expectedTitle] of pages) {
    const { status, headers, text } = await get(pathname);
    assert.equal(status, 200, pathname);
    assert.match(headers.get('content-type') || '', /text\/html/);
    assert.ok(text.includes(expectedTitle), `${pathname} title missing "${expectedTitle}"`);
    assert.ok(text.includes('class="demo-banner"'));
    assert.ok(text.includes('id="site-header"') && text.includes('id="site-footer"'), `${pathname} needs the shared header and footer mounts`);
    assert.ok(text.includes('/js/app.js'));
    assert.ok(text.includes('/css/styles.css'));
    assert.ok(text.includes('example purposes only'));
    for (const forbidden of ['Sriram Store', 'Grab & Go', 'grocery', 'Amul', 'UPI', 'Cash on Delivery']) {
      assert.ok(!text.includes(forbidden), `${pathname} still contains "${forbidden}"`);
    }
  }

  const css = await get('/css/styles.css');
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type') || '', /text\/css/);
  assert.ok(css.text.includes('.demo-banner'));

  const js = await get('/js/app.js');
  assert.equal(js.status, 200);
  assert.match(js.headers.get('content-type') || '', /javascript/);
  assert.ok(js.text.includes('Sriram Hub') && js.text.includes('/api/checkout'));

  const cleanUrl = await get('/shop');
  assert.equal(cleanUrl.status, 200, 'extensionless /shop should serve shop.html');
  assert.ok(cleanUrl.text.includes('Shop Men\'s Wear — Sriram Hub'));
});

check('separate admin page and assets are served', async () => {
  const page = await get('/admin', { headers: { Accept: 'text/html' } });
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type') || '', /text\/html/);
  assert.equal(page.headers.get('cache-control'), 'no-store');
  assert.equal(page.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.ok(page.text.includes('Admin — Sriram Hub Demo Store'));
  assert.ok(page.text.includes('id="login-form"') && page.text.includes('id="admin-app"'));
  assert.ok(page.text.includes('/admin/admin.js') && page.text.includes('/admin/admin.css'));
  assert.ok(page.text.includes('name="robots" content="noindex, nofollow"'));
  assert.ok(!page.text.includes('id="site-header"'), 'admin should use a separate shell without the storefront header');

  const slash = await get('/admin/', { headers: { Accept: 'text/html' } });
  assert.equal(slash.status, 200);
  assert.ok(slash.text.includes('id="login-form"'));

  const adminCss = await get('/admin/admin.css');
  assert.equal(adminCss.status, 200);
  assert.match(adminCss.headers.get('content-type') || '', /text\/css/);
  assert.ok(adminCss.text.includes('.admin-shell'));

  const adminJs = await get('/admin/admin.js');
  assert.equal(adminJs.status, 200);
  assert.match(adminJs.headers.get('content-type') || '', /javascript/);
  assert.ok(adminJs.text.includes('/api/admin/orders') && adminJs.text.includes('/api/admin/login'));
});

check('unknown pages return the custom 404 and unknown APIs return JSON 404', async () => {
  const page = await get('/not-a-real-page', { headers: { Accept: 'text/html' } });
  assert.equal(page.status, 404);
  assert.ok(page.text.includes('This rail is empty.'));
  assert.ok(page.text.includes('Sriram Hub'));

  const api = await get('/api/not-a-real-route');
  assert.equal(api.status, 404);
  assert.deepEqual(api.data, { error: 'API route not found' });
});

check('security and demo headers are present', async () => {
  const { headers } = await get('/');
  assert.equal(headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.equal(headers.get('x-demo-store'), 'Sriram Hub');
  assert.equal(headers.get('x-powered-by'), null);
});

check('GET /api/products filters by category', async () => {
  const all = await get('/api/products');
  assert.equal(all.status, 200);
  assert.equal(all.data.total, 12);
  assert.equal(all.data.products.length, 12);

  for (const category of CATEGORIES) {
    const { status, data } = await get(`/api/products?category=${category.slug}`);
    assert.equal(status, 200);
    assert.equal(data.total, 3, `${category.slug} should have 3 products`);
    assert.ok(data.products.every((product) => product.category === category.slug));
  }

  const badCategory = await get('/api/products?category=shoes');
  assert.equal(badCategory.status, 400);
  assert.match(badCategory.data.error, /Unknown category/);

  const noLongerValidCategory = await get('/api/products?category=grocery');
  assert.equal(noLongerValidCategory.status, 400, 'legacy categories must not be accepted');
});

check('GET /api/products searches names, colours and descriptions', async () => {
  const linen = await get('/api/products?search=linen');
  assert.equal(linen.status, 200);
  assert.ok(linen.data.products.some((product) => product.slug === 'linen-weekend-shirt'));
  assert.ok(linen.data.products.length >= 1 && linen.data.products.length < 12);

  const olive = await get('/api/products?search=olive');
  assert.equal(olive.data.total, 1);
  assert.equal(olive.data.products[0].slug, 'lightweight-bomber-jacket');

  const none = await get('/api/products?search=zzzznotathing');
  assert.equal(none.status, 200);
  assert.equal(none.data.total, 0);
  assert.deepEqual(none.data.products, []);
});

check('GET /api/products sorts and validates sort options', async () => {
  const asc = await get('/api/products?sort=price_asc');
  assert.equal(asc.status, 200);
  const ascPrices = asc.data.products.map((product) => product.price);
  assert.deepEqual(ascPrices, [...ascPrices].sort((a, b) => a - b));
  assert.equal(asc.data.products[0].slug, 'classic-crew-tee');

  const desc = await get('/api/products?sort=price_desc');
  const descPrices = desc.data.products.map((product) => product.price);
  assert.deepEqual(descPrices, [...descPrices].sort((a, b) => b - a));
  assert.equal(desc.data.products[0].slug, 'classic-denim-jacket');

  const byName = await get('/api/products?sort=name');
  const names = byName.data.products.map((product) => product.name);
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b)));

  const featured = await get('/api/products?sort=featured');
  assert.equal(featured.data.products[0].featured, true);

  const badSort = await get('/api/products?sort=popularity');
  assert.equal(badSort.status, 400);
  assert.match(badSort.data.error, /Unknown sort/);
});

check('GET /api/products/:slug returns one product or 404', async () => {
  const found = await get('/api/products/classic-crew-tee');
  assert.equal(found.status, 200);
  assert.equal(found.data.product.name, 'Classic Crew Tee');
  assert.deepEqual(found.data.product.sizes, ['XS', 'S', 'M', 'L', 'XL', 'XXL']);
  assert.equal(found.data.product.category_name, 'T-Shirts');

  const missing = await get('/api/products/not-a-real-product');
  assert.equal(missing.status, 404);
  assert.deepEqual(missing.data, { error: 'Product not found' });
});

check('POST /api/checkout creates a pretend order and recalculates totals', async () => {
  const { status, data, headers } = await postJson('/api/checkout', {
    items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 2, price: 1, line_total: 1 }],
  });
  assert.equal(status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.demo, true);
  assert.match(data.order_number, /^DEMO-\d{8}-[0-9A-F]{6}$/);
  assert.match(data.message, /Demo order placed/i);
  assert.equal(data.summary.item_count, 2);
  assert.equal(data.summary.subtotal, 1098);
  assert.equal(data.summary.shipping, 79);
  assert.equal(data.summary.total, 1177);
  assert.equal(data.summary.items.length, 1);
  assert.equal(data.summary.items[0].unit_price, 549, 'client-supplied price must be ignored');
  assert.equal(data.summary.items[0].line_total, 1098);
  assert.equal(data.summary.items[0].name, 'Classic Crew Tee');
  assert.equal(data.summary.items[0].size, 'M');
  assert.equal(headers.get('cache-control'), 'no-store');
  assert.equal(headers.get('set-cookie'), null, 'demo checkout must not set cookies');
});

check('POST /api/checkout applies pretend free delivery over the threshold', async () => {
  const { status, data } = await postJson('/api/checkout', {
    items: [
      { slug: 'classic-crew-tee', size: 'L', quantity: 2 },
      { slug: 'straight-fit-indigo-jeans', size: '32', quantity: 1 },
    ],
  });
  assert.equal(status, 200);
  assert.equal(data.summary.subtotal, 1098 + 1649);
  assert.equal(data.summary.shipping, 0);
  assert.equal(data.summary.total, 1098 + 1649);
  assert.equal(data.summary.item_count, 3);
  assert.equal(data.summary.free_shipping_threshold, STORE.free_shipping_threshold);
});

check('POST /api/checkout merges duplicate lines and enforces the demo quantity limit', async () => {
  const merged = await postJson('/api/checkout', {
    items: [
      { slug: 'everyday-oxford-shirt', size: 'm', quantity: 1 },
      { slug: 'everyday-oxford-shirt', size: 'M', quantity: 2 },
    ],
  });
  assert.equal(merged.status, 200);
  assert.equal(merged.data.summary.items.length, 1);
  assert.equal(merged.data.summary.items[0].quantity, 3);
  assert.equal(merged.data.summary.subtotal, 1249 * 3);

  const tooMany = await postJson('/api/checkout', {
    items: [
      { slug: 'everyday-oxford-shirt', size: 'M', quantity: 6 },
      { slug: 'everyday-oxford-shirt', size: 'M', quantity: 5 },
    ],
  });
  assert.equal(tooMany.status, 400);
  assert.match(tooMany.data.error, /cannot exceed 10/);
});

check('demo admin panel requires login and records pretend order totals', async () => {
  const unauth = await get('/api/admin/orders');
  assert.equal(unauth.status, 401);
  assert.equal(unauth.headers.get('cache-control'), 'no-store');
  assert.deepEqual(unauth.data, { error: 'Admin login required.' });

  if (!IS_LOCAL) return; // Deployment password is private; local runs cover sign-in.

  const noPassword = await postJson('/api/admin/login', {});
  assert.equal(noPassword.status, 401);
  assert.deepEqual(noPassword.data, { error: 'Incorrect password.' });

  const badLogin = await postJson('/api/admin/login', { password: 'definitely-wrong-password' });
  assert.equal(badLogin.status, 401);
  assert.equal(badLogin.headers.get('set-cookie'), null);

  const login = await postJson('/api/admin/login', { password: TEST_ADMIN_PASSWORD });
  assert.equal(login.status, 200);
  assert.deepEqual(login.data, { ok: true, demo: true });
  const setCookie = login.headers.get('set-cookie') || '';
  assert.match(setCookie, /^sriram_admin_session=[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+;/);
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /SameSite=Strict/);
  assert.match(setCookie, /Path=\//);
  assert.match(setCookie, /Max-Age=28800/);
  assert.ok(!setCookie.includes(TEST_ADMIN_PASSWORD), 'cookie must not contain the admin password');
  const cookie = setCookie.split(';')[0];

  const tampered = await get('/api/admin/orders', { headers: { Cookie: `${cookie}tampered` } });
  assert.equal(tampered.status, 401, 'a tampered admin session cookie must be rejected');

  const before = await get('/api/admin/orders', { headers: { Cookie: cookie } });
  assert.equal(before.status, 200);
  assert.equal(before.data.ok, true);
  assert.equal(before.data.demo, true);
  assert.ok(Array.isArray(before.data.orders));
  assert.equal(before.data.stats.order_count, before.data.orders.length);
  const baselineCount = before.data.stats.order_count;
  const baselineRevenue = before.data.stats.pretend_revenue;
  const baselineItems = before.data.stats.items_sold;

  const placed = await postJson('/api/checkout', {
    items: [{ slug: 'classic-denim-jacket', size: 'L', quantity: 1 }],
  });
  assert.equal(placed.status, 200);
  assert.equal(placed.data.summary.subtotal, 2249);
  assert.equal(placed.data.summary.shipping, 0);
  assert.equal(placed.data.summary.total, 2249);

  const after = await get('/api/admin/orders', { headers: { Cookie: cookie } });
  assert.equal(after.status, 200);
  assert.equal(after.data.stats.order_count, baselineCount + 1);
  assert.equal(after.data.stats.pretend_revenue, baselineRevenue + 2249);
  assert.equal(after.data.stats.items_sold, baselineItems + 1);
  assert.equal(after.data.stats.average_order, Math.round((baselineRevenue + 2249) / (baselineCount + 1)));

  const newest = after.data.orders[0];
  assert.equal(newest.order_number, placed.data.order_number);
  assert.equal(newest.total, 2249);
  assert.equal(newest.demo, true);
  assert.ok(!Number.isNaN(Date.parse(newest.created_at)));
  assert.deepEqual(
    Object.keys(newest).sort(),
    ['created_at', 'currency', 'currency_symbol', 'demo', 'item_count', 'items', 'order_number', 'shipping', 'subtotal', 'total']
  );
  assert.equal(newest.items[0].name, 'Classic Denim Jacket');
  assert.equal(newest.items[0].size, 'L');
  assert.equal(newest.items[0].quantity, 1);

  const saved = JSON.parse(fs.readFileSync(TEST_ORDERS_FILE, 'utf8'));
  assert.ok(Array.isArray(saved));
  assert.equal(saved.length, baselineCount + 1);
  assert.equal(saved[0].order_number, placed.data.order_number);
  const rawLatest = JSON.stringify(saved[0]).toLowerCase();
  for (const forbidden of ['email', 'phone', 'address', 'card', 'cvv', 'password', 'upi', 'customer']) {
    assert.ok(!rawLatest.includes(forbidden), `demo order record must not contain "${forbidden}"`);
  }

  const logout = await postJson('/api/admin/logout', {}, { Cookie: cookie });
  assert.equal(logout.status, 200);
  assert.match(logout.headers.get('set-cookie') || '', /Max-Age=0/);
  assert.match(logout.headers.get('set-cookie') || '', /HttpOnly/);

  const afterLogout = await get('/api/admin/orders');
  assert.equal(afterLogout.status, 401);
});

check('demo admin configuration stays locked in production until credentials are strong', async () => {
  const { getAdminConfig } = require('../src/admin');
  const missing = getAdminConfig({ NODE_ENV: 'production' });
  assert.equal(missing.configured, false);
  assert.deepEqual(missing.checks, { ADMIN_PASSWORD: 'missing', ADMIN_SESSION_SECRET: 'missing' });

  const shortPassword = getAdminConfig({
    NODE_ENV: 'production',
    ADMIN_PASSWORD: 'short',
    ADMIN_SESSION_SECRET: 'long-enough-session-secret',
  });
  assert.equal(shortPassword.configured, false);
  assert.deepEqual(shortPassword.checks, { ADMIN_PASSWORD: 'too_short', ADMIN_SESSION_SECRET: 'ok' });

  const shortSecret = getAdminConfig({
    NODE_ENV: 'production',
    ADMIN_PASSWORD: 'long-enough-password',
    ADMIN_SESSION_SECRET: 'short',
  });
  assert.equal(shortSecret.configured, false);
  assert.deepEqual(shortSecret.checks, { ADMIN_PASSWORD: 'ok', ADMIN_SESSION_SECRET: 'too_short' });

  const ready = getAdminConfig({
    NODE_ENV: 'production',
    ADMIN_PASSWORD: 'long-enough-password',
    ADMIN_SESSION_SECRET: 'long-enough-session-secret',
  });
  assert.equal(ready.configured, true);
  assert.equal(ready.usingFallback, false);
  assert.deepEqual(ready.checks, { ADMIN_PASSWORD: 'ok', ADMIN_SESSION_SECRET: 'ok' });

  const preview = getAdminConfig({});
  assert.equal(preview.configured, true);
  assert.equal(preview.usingFallback, true);
});

check('admin configuration errors identify the invalid variable without revealing values', async () => {
  if (!IS_LOCAL) return; // Live deployment credentials are private.

  const { getAdminConfig, getAdminDiagnostics, describeAdminConfigIssue } = require('../src/admin');
  const saved = {
    NODE_ENV: process.env.NODE_ENV,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
    ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
  };
  const restore = () => {
    for (const key of Object.keys(saved)) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  };

  try {
    process.env.NODE_ENV = 'production';
    process.env.ADMIN_PASSWORD = 'local-test-password-value';
    process.env.ADMIN_SESSION_SECRET = 'tiny-secret';
    const shortSecret = await get('/api/admin/orders');
    assert.equal(shortSecret.status, 503);
    assert.equal(shortSecret.headers.get('cache-control'), 'no-store');
    assert.equal(shortSecret.data.code, 'ADMIN_PANEL_NOT_CONFIGURED');
    assert.match(shortSecret.data.error, /ADMIN_SESSION_SECRET is shorter than the required 16 characters/i);
    assert.equal(shortSecret.data.admin.configured, false);
    assert.equal(shortSecret.data.admin.checks.ADMIN_PASSWORD, 'ok');
    assert.equal(shortSecret.data.admin.checks.ADMIN_SESSION_SECRET, 'too_short');
    assert.equal(shortSecret.data.admin.requirements.ADMIN_PASSWORD.minLength, 8);
    assert.equal(shortSecret.data.admin.requirements.ADMIN_SESSION_SECRET.minLength, 16);
    const shortSecretBody = JSON.stringify(shortSecret.data);
    assert.ok(!shortSecretBody.includes(process.env.ADMIN_PASSWORD), 'error body must not reveal the password value');
    assert.ok(!shortSecretBody.includes(process.env.ADMIN_SESSION_SECRET), 'error body must not reveal the secret value');

    delete process.env.ADMIN_PASSWORD;
    process.env.ADMIN_SESSION_SECRET = 'local-test-session-secret-0123456789';
    const missingPassword = await postJson('/api/admin/login', { password: 'anything' });
    assert.equal(missingPassword.status, 503);
    assert.equal(missingPassword.data.code, 'ADMIN_PANEL_NOT_CONFIGURED');
    assert.match(missingPassword.data.error, /ADMIN_PASSWORD is not visible to this deployment/i);
    assert.equal(missingPassword.data.admin.checks.ADMIN_PASSWORD, 'missing');
    assert.equal(missingPassword.data.admin.checks.ADMIN_SESSION_SECRET, 'ok');
    assert.ok(!JSON.stringify(missingPassword.data).includes(process.env.ADMIN_SESSION_SECRET));

    const productionConfig = getAdminConfig({
      NODE_ENV: 'production',
      ADMIN_PASSWORD: 'short',
      ADMIN_SESSION_SECRET: 'also-short',
    });
    const message = describeAdminConfigIssue(productionConfig);
    assert.match(message, /ADMIN_PASSWORD is shorter than the required 8 characters/i);
    assert.match(message, /ADMIN_SESSION_SECRET is shorter than the required 16 characters/i);
    const diagnostics = JSON.stringify(getAdminDiagnostics(productionConfig));
    assert.ok(!diagnostics.includes('also-short'), 'diagnostics must not include credential values');
    assert.ok(diagnostics.includes('too_short'));
  } finally {
    restore();
  }
});

check('POST /api/checkout rejects invalid or incomplete carts', async () => {
  const cases = [
    ['empty body', {}, /empty/i],
    ['empty items', { items: [] }, /empty/i],
    ['unknown product', { items: [{ slug: 'mystery-hoodie', size: 'M', quantity: 1 }] }, /Unknown product/i],
    ['invalid size', { items: [{ slug: 'relaxed-cargo-denim', size: 'S', quantity: 1 }] }, /not available/i],
    ['zero quantity', { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 0 }] }, /Quantity/i],
    ['fractional quantity', { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 1.5 }] }, /Quantity/i],
    ['over-limit quantity', { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 11 }] }, /Quantity/i],
    ['array body', [], /empty/i],
  ];
  for (const [label, body, pattern] of cases) {
    const { status, data } = await postJson('/api/checkout', body);
    assert.equal(status, 400, `${label}: expected 400`);
    assert.match(data.error, pattern, `${label}: unexpected error message`);
  }
});

check('POST /api/checkout refuses payment or personal details', async () => {
  const base = { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 1 }] };
  const sensitiveBodies = [
    { ...base, card_number: '4111111111111111' },
    { ...base, cvv: '123' },
    { ...base, upi_pin: '1234' },
    { ...base, payment_method: 'Card' },
    { ...base, customer_email: 'someone@example.com' },
    { ...base, address: '1 Demo Street' },
  ];
  for (const body of sensitiveBodies) {
    const { status, data, headers } = await postJson('/api/checkout', body);
    assert.equal(status, 400, Object.keys(body).join(','));
    assert.match(data.error, /cart items only/i);
    assert.equal(headers.get('set-cookie'), null);
  }
});

check('POST /api/checkout handles malformed JSON safely', async () => {
  const { status, data } = await postJson('/api/checkout', '{"items": [');
  assert.equal(status, 400);
  assert.match(data.error, /valid JSON/i);
});

check('legacy auth and order endpoints are not available', async () => {
  const endpoints = [
    ['POST', '/api/auth/login'],
    ['POST', '/api/auth/register'],
    ['GET', '/api/auth/me'],
    ['POST', '/api/orders'],
    ['GET', '/api/orders/my'],
    ['GET', '/api/admin/dashboard'],
  ];
  for (const [method, pathname] of endpoints) {
    const response = await get(pathname, {
      method,
      headers: method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
      body: method === 'POST' ? '{}' : undefined,
    });
    assert.equal(response.status, 404, `${method} ${pathname} should be gone`);
    assert.deepEqual(response.data, { error: 'API route not found' });
  }
});

check('storefront and admin runtimes make no external network calls', async () => {
  const js = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'app.js'), 'utf8');
  assert.ok(js.includes('/api/catalog'));
  assert.ok(js.includes('/api/checkout'));
  const externalUrls = js.match(/https?:\/\/[^\s"'`<>]+/gi) || [];
  const unexpected = externalUrls.filter((url) => !SOCIAL_LINKS.some((link) => link.href === url));
  assert.deepEqual(unexpected, [], `app.js should only contain the three social profile URLs, found: ${unexpected.join(', ')}`);
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'css', 'styles.css'), 'utf8');
  assert.ok(css.includes('.demo-banner'));
  assert.ok(!/@import\s+url\(\s*['"]?https?:/i.test(css), 'styles.css should not import remote styles');

  const adminJs = fs.readFileSync(path.join(PUBLIC_DIR, 'admin', 'admin.js'), 'utf8');
  assert.ok(adminJs.includes('/api/admin/login') && adminJs.includes('/api/admin/orders') && adminJs.includes('/api/admin/logout'));
  assert.ok(!/https?:\/\//i.test(adminJs), 'admin.js should not reference external URLs');
  const adminCss = fs.readFileSync(path.join(PUBLIC_DIR, 'admin', 'admin.css'), 'utf8');
  assert.ok(adminCss.includes('.admin-shell') && adminCss.includes('.login-view'));
  assert.ok(!/@import\s+url\(\s*['"]?https?:/i.test(adminCss), 'admin.css should not import remote styles');
  assert.ok(!/url\(\s*['"]?https?:/i.test(adminCss), 'admin.css should not load remote assets');
});

check('footer social icon links are exact and open in a new tab', async () => {
  const js = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'css', 'styles.css'), 'utf8');
  const externalHrefs = [...js.matchAll(/href:\s*'(https?:\/\/[^']+)'/g)].map((match) => match[1]);
  assert.deepEqual(externalHrefs, SOCIAL_LINKS.map((link) => link.href));
  for (const link of SOCIAL_LINKS) {
    assert.ok(js.includes(`label: '${link.label}'`), `missing ${link.label} link label`);
  }
  assert.ok(js.includes('socialLinksMarkup()'), 'footer should render the social links helper');
  assert.ok(js.includes('class="social-links"') && js.includes('class="social-link"'));
  assert.ok(js.includes('target="_blank"'));
  assert.ok(js.includes('rel="noopener noreferrer"'));
  assert.ok(js.includes('(opens in a new tab)'));
  const iconCount = (
    js.match(/viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"/g) || []
  ).length;
  assert.equal(iconCount, 3, 'expected one icon for each social link');
  assert.ok(css.includes('.footer-socials') && css.includes('.social-link'));
  assert.match(css, /@media\s*\(max-width:\s*940px\)\s*\{[\s\S]*?\.footer-bottom\s*\{[^}]*flex-direction:\s*column/);
});

check('footer shows the contact email and drops the framework credit', async () => {
  const js = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'css', 'styles.css'), 'utf8');
  assert.ok(js.includes(`CONTACT_EMAIL = '${CONTACT_EMAIL}'`));
  assert.ok(js.includes('contactEmailMarkup()'));
  assert.ok(js.includes('class="footer-email"'));
  assert.ok(js.includes('href="mailto:${escapeHtml(CONTACT_EMAIL)}"'));
  assert.ok(js.includes('<span>${escapeHtml(CONTACT_EMAIL)}</span>'));
  assert.ok(js.includes('aria-label="Email Sriram Hub at ${escapeHtml(CONTACT_EMAIL)}"'));
  assert.ok(css.includes('.footer-contact') && css.includes('.footer-email'));
  assert.ok(!js.includes('footer-built'));
  assert.ok(!/Built with Node\.js\s*\+\s*Express/i.test(js));
  assert.ok(!/No data collected/i.test(js));
});

/* ---------------------------------- Runner ---------------------------------- */

async function main() {
  const externalBase = (process.env.BASE_URL || '').replace(/\/+$/, '');
  if (externalBase) {
    baseUrl = externalBase;
  } else {
    await new Promise((resolve) => {
      localServer = app.listen(0, '127.0.0.1', resolve);
    });
    const { port } = localServer.address();
    baseUrl = `http://127.0.0.1:${port}`;
  }

  console.log(`Sriram Hub smoke test → ${baseUrl}`);
  let passed = 0;
  const failures = [];

  for (const { name, fn } of checks) {
    try {
      await fn();
      passed += 1;
      console.log(`  ok   ${name}`);
    } catch (error) {
      failures.push({ name, error });
      console.log(`  FAIL ${name}\n       ${error.message}`);
    }
  }

  if (localServer) {
    if (typeof localServer.closeAllConnections === 'function') localServer.closeAllConnections();
    await new Promise((resolve) => localServer.close(resolve));
  }
  cleanupTestOrders();

  console.log(`\n${passed} passed, ${failures.length} failed`);
  if (failures.length > 0) process.exitCode = 1;
}

function cleanupTestOrders() {
  try {
    fs.rmSync(TEST_ORDERS_FILE, { force: true });
  } catch {
    /* ignore temp cleanup issues */
  }
}

main().catch((error) => {
  console.error('Smoke test crashed:', error);
  if (localServer) {
    try {
      localServer.close();
    } catch {
      /* ignore */
    }
  }
  cleanupTestOrders();
  process.exitCode = 1;
});
```


---

## `README.md`

````md
# Sriram Hub — Men's Wear Demo Store

Sriram Hub is a small, self-contained men's wear demo store built with **Node.js, Express, and vanilla HTML/CSS/JS**. It borrows the confident, sporty energy of big fashion retail and turns it into a lighthearted parody — with **no real brands, logos, product photos, prices, real orders, payments, or customer data**.

It also includes a **separate password-protected demo admin panel** at `/admin` that shows pretend order counts, totals and a read-only catalogue. No real orders or personal data are collected.

> **Demo notice:** Sriram Hub is a demo store for example purposes only. No real products, orders, payments or customer data.

Every product, illustration, price and description is fictional. Checkout is pretend: it asks for nothing personal, stores no customer details and simply returns a friendly confirmation while adding a pretend order summary to the demo admin log.

---

## What's included

- **4 menswear categories** — Shirts, T-Shirts, Jeans, Jackets.
- **12 fake products** (3 per category), each with a name, fictional price, local SVG illustration, short description, colour, available sizes and generic care specs.
- **Storefront pages** — Home, Shop / category / search, Product detail, Cart, Demo Checkout, Demo order confirmation and a custom 404.
- **Search, category filters and sorting** — client-side over the 12-product catalogue, with URL query parameters (`category`, `search`, `sort`) so views can be shared.
- **Browser-only bag** — quantities and totals live in `localStorage`; no account or server-side cart.
- **Fake checkout** — `POST /api/checkout` accepts only `slug`, `size` and `quantity` lines, recalculates totals from the catalogue, returns a `DEMO-…` number and saves only that pretend order summary locally for the demo admin panel. No real orders, stock, payments or customer details are stored.
- **Separate demo admin panel (`/admin`)** — password login, pretends order totals, saved demo orders table and read-only catalogue. Uses a separate admin layout and does not share the storefront header/footer.
- **Responsive, accessible layout** — mobile menu, keyboard-friendly controls, visible focus styles, skip links, reduced-motion support and semantic headings.
- **Footer email and social icons** — a visible contact email link (`srirammurthi2007@gmail.com`) plus the existing LinkedIn, Discord and YouTube links shown as accessible icon buttons at the bottom of every storefront page, each social link opening in a new tab.
- **No remote assets or trackers** — no remote fonts, scripts, trackers or images are loaded. The footer social links are plain outbound links and request nothing until clicked.
- **Built-in verification** — `npm run build` validates the catalogue, assets, admin panel, links and content; `npm run test:api` boots the app on a random port and checks the pages, APIs, checkout, admin login and demo order log.

---

## Quick start

Requirements: **Node.js 18 or newer** (tested on Node 26) and npm.

```bash
npm install
npm start
```

Open:

- Storefront: <http://localhost:3000>
- Demo admin panel: <http://localhost:3000/admin>

If `ADMIN_PASSWORD` is not set outside production, the local preview admin password is:

```text
sriram-demo-admin
```

Set a different port with `PORT=4000 npm start` (PowerShell: `$env:PORT=4000; npm start`).

### Admin environment variables

The admin password and cookie-signing secret are read from environment variables:

| Variable | Purpose | Requirement |
| :--- | :--- | :--- |
| `ADMIN_PASSWORD` | Password for `/admin` login | Required in production (8+ characters). Local preview falls back to `sriram-demo-admin`. |
| `ADMIN_SESSION_SECRET` | Signs the admin session cookie | Required in production (16+ characters). Local preview uses a built-in development secret. |
| `DEMO_ORDERS_FILE` | Optional path for the demo order JSON log | Defaults to `storage/demo-orders.json`, or the OS temp folder on Vercel. |

Set them in your shell before `npm start`. PowerShell example:

```powershell
$env:ADMIN_PASSWORD = "your-strong-admin-password"
$env:ADMIN_SESSION_SECRET = "your-long-random-session-secret"
npm start
```

Bash example:

```bash
ADMIN_PASSWORD='your-strong-admin-password' \
ADMIN_SESSION_SECRET='your-long-random-session-secret' \
npm start
```

Notes:

- The app does **not** automatically load values from `.env`. Set variables in your shell or in the hosting dashboard; `.env.example` lists the names with blank values. Never commit real secrets.
- When `NODE_ENV=production`, admin login stays disabled (HTTP 503) until both `ADMIN_PASSWORD` (8+ characters) and `ADMIN_SESSION_SECRET` (16+ characters) are set. The storefront still works.
- If the 503 message says a variable is "not visible" or "shorter than the required" length, fix that variable in the hosting dashboard for the deployment's environment (Production or Preview), then redeploy. The error never includes the values. On Vercel, use the exact names `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`, enable them for the environment you are opening, and add them to the same Vercel project that serves the URL.
- Changing `ADMIN_SESSION_SECRET` signs out existing admin sessions.

### Scripts

| Command | What it does |
| :--- | :--- |
| `npm start` | Starts the Express server on port `3000` (or `PORT`). |
| `npm run build` | Runs the build verification pass: catalogue, SVG assets, page links, admin panel, JS syntax, CSS sanity and legacy-content scan. No bundling is needed. |
| `npm run test:api` | Boots the app on a random local port (unless `BASE_URL` is set) and runs the API + storefront + demo admin smoke tests. Local runs use a temporary JSON file and clean it up afterwards. |
| `npm test` | Runs `build` followed by `test:api`. |

---

## Pages

| Page | File | Highlights |
| :--- | :--- | :--- |
| Home | `public/index.html` | Hero, category cards, featured products, ticker, how-it-works steps |
| Shop | `public/shop.html` | Category filter, live search, sort, result count, empty state |
| Product | `public/product.html?slug=…` | Illustration, price, description, size picker, quantity, add to bag, related products |
| Cart | `public/cart.html` | Quantity controls, remove, pretend delivery threshold, totals |
| Checkout | `public/checkout.html` | No inputs at all — just order summary and “Place demo order” |
| Success | `public/order-success.html` | Demo confirmation from `sessionStorage`; no payment or customer data |
| Not found | `public/404.html` | Custom 404 served for unknown non-API routes |
| Demo admin | `public/admin/index.html` via `/admin` | Separate password-protected admin shell with overview, demo orders and catalogue |

The storefront header, footer (including the contact email, social icon links and admin link), cart badge and page content are rendered by `public/js/app.js` from `/api/catalog`.

The admin panel is a separate interface with its own `public/admin/admin.css` and `public/admin/admin.js`. It sends `X-Robots-Tag: noindex, nofollow` and keeps all demo order data behind the admin login API.

---

## Demo admin panel

Open `/admin` and sign in with the admin password.

### What the admin panel shows

- **Overview cards** — number of demo orders, pretend revenue, pretend items sold and average demo order value.
- **Demo orders table** — newest first: demo order number, items and sizes, date/time, item count, pretend subtotal, pretend delivery and pretend total.
- **Catalogue** — read-only cards for the 12 fictional products (illustration, category, price, sizes, colour, featured badge). The catalogue comes straight from `src/catalog.js`.
- **Refresh** — reloads summaries, orders and catalogue. The data also refreshes when you return to the tab.
- **Sign out** — clears the admin session cookie.

The storefront footer “Demo” column includes an **Admin panel** link to `/admin`.

### Login and session security

- Password check uses SHA-256 with a timing-safe comparison; the password is never returned by the API.
- The session cookie (`sriram_admin_session`) is stateless and signed with HMAC-SHA256 using `ADMIN_SESSION_SECRET`; it lasts 8 hours.
- Cookie flags: `HttpOnly`, `SameSite=Strict`, `Path=/`, `Max-Age=28800`, plus `Secure` when `NODE_ENV=production`.
- Repeated failed logins from one IP are throttled after 6 attempts for 10 minutes.
- The admin page and admin APIs send `Cache-Control: no-store`.
- The admin page is not indexed (`noindex, nofollow`).
- This is a demo admin login (single password, no user accounts). For a real shop, use a proper user system, database and CSRF protection.

### Demo order log

Every successful `POST /api/checkout` saves a pretend order summary to a local JSON file:

- Default path: `storage/demo-orders.json` (the `storage/` folder is gitignored and created automatically).
- Override with `DEMO_ORDERS_FILE` if needed.
- On Vercel, the default falls back to the OS temp folder because the deployment filesystem is read-only. That file is ephemeral and per instance, so demo order history may reset on serverless hosting. Run the app on a normal Node server if you want the demo order list to persist.
- The newest 200 demo orders are kept; older records are trimmed.
- Saved fields: demo order number, timestamp, items (slug, name, category, colour, size, quantity, unit price, line total, image), item count, subtotal, pretend delivery, total, currency. **No customer name, email, phone, address or payment details are ever saved.**
- Delete `storage/demo-orders.json` (or clear the configured file) to reset the demo admin order history.

---

## API

All endpoints return JSON. There are no customer accounts, no admin user table and no database.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | `{ ok, store: "Sriram Hub", mode: "demo", products, categories }` |
| `GET` | `/api/catalog` | Store metadata, 4 categories and all 12 products — used by the storefront and admin catalogue |
| `GET` | `/api/products` | Optional `category`, `search`, `sort` (`featured`, `price_asc`, `price_desc`, `name`) |
| `GET` | `/api/products/:slug` | One product or `404` |
| `POST` | `/api/checkout` | Fake checkout; returns a pretend order summary and saves the demo order summary for `/admin` |
| `POST` | `/api/admin/login` | Body `{ "password": "…" }`; sets an HttpOnly admin session cookie on success |
| `POST` | `/api/admin/logout` | Clears the admin session cookie |
| `GET` | `/api/admin/orders` | Requires admin login; returns saved demo orders and pretend totals |

### Example fake checkout

```bash
curl -X POST http://localhost:3000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{"items":[{"slug":"classic-crew-tee","size":"M","quantity":2}]}'
```

```json
{
  "ok": true,
  "demo": true,
  "order_number": "DEMO-20261226-A1B2C3",
  "message": "Demo order placed! This is a pretend confirmation.",
  "notice": "No payment was taken, no real order was created and no personal data was stored. This pretend order was added to the local demo admin panel. Sriram Hub is a demo store for example purposes only.",
  "summary": {
    "items": [
      {
        "slug": "classic-crew-tee",
        "name": "Classic Crew Tee",
        "size": "M",
        "quantity": 2,
        "unit_price": 549,
        "line_total": 1098
      }
    ],
    "item_count": 2,
    "subtotal": 1098,
    "shipping": 79,
    "total": 1177
  }
}
```

Fake checkout rules:

- Only `items[].slug`, `items[].size` and `items[].quantity` are read. Client-supplied prices are ignored.
- Quantities must be whole numbers from `1` to `10`; duplicate `slug + size` lines are merged and capped at `10`.
- Delivery is free when the pretend subtotal reaches the fictional threshold (`₹1,999`), otherwise a fictional `₹79` is added.
- Bodies containing payment or personal fields (card details, PINs, passwords, names, emails, addresses, etc.) are rejected with `400`.
- No real order is created, no stock moves and checkout sets no cookies. The response is marked `Cache-Control: no-store`.
- The pretend order summary is saved to the local demo admin order log (see above); the browser tab keeps the confirmation in `sessionStorage` for the success page.

### Example demo admin requests

```bash
curl -c cookies.txt -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"sriram-demo-admin"}'

curl -b cookies.txt http://localhost:3000/api/admin/orders

curl -b cookies.txt -c cookies.txt -X POST http://localhost:3000/api/admin/logout
```

---

## Catalogue

| Category | Products | Fictional price range |
| :--- | :--- | :--- |
| Shirts | Everyday Oxford Shirt, Linen Weekend Shirt, Midnight Formal Shirt | ₹1,249 – ₹1,449 |
| T-Shirts | Classic Crew Tee, Striped Pocket Tee, Oversized Print Tee | ₹549 – ₹699 |
| Jeans | Straight-Fit Indigo Jeans, Slim Tapered Black Jeans, Relaxed Cargo Denim | ₹1,649 – ₹1,849 |
| Jackets | Lightweight Bomber Jacket, Classic Denim Jacket, Everyday Windbreaker | ₹1,949 – ₹2,249 |

`src/catalog.js` is the single source of truth. Each product has an `image` path pointing at a locally generated SVG illustration in `public/images/products/`. The logo is `public/images/logo.svg`. No photographs, real logos or trademarked marks are used.

Category slugs: `shirts`, `t-shirts`, `jeans`, `jackets`.

---

## Project structure

```text
.
├── api/index.js              # Optional Vercel serverless entry point (re-exports server.js)
├── public/
│   ├── index.html            # Home
│   ├── shop.html             # Category / search / sort listing
│   ├── product.html          # Product detail shell
│   ├── cart.html             # Bag
│   ├── checkout.html         # Fake checkout
│   ├── order-success.html    # Pretend confirmation
│   ├── 404.html              # Custom not-found page
│   ├── admin/
│   │   ├── index.html        # Separate demo admin login + dashboard shell
│   │   ├── admin.css         # Admin-only responsive design system
│   │   └── admin.js          # Admin login, orders, totals and catalogue rendering
│   ├── css/styles.css        # Storefront responsive design system
│   ├── js/app.js             # Storefront runtime: catalog, chrome, cart, checkout
│   └── images/
│       ├── logo.svg
│       └── products/*.svg    # 12 generic product illustrations
├── scripts/build.js          # `npm run build` verification pass
├── src/
│   ├── catalog.js            # Store metadata, categories and 12 fake products
│   ├── admin.js              # Demo admin password + signed cookie helpers
│   └── demo-orders.js        # Local JSON demo order log + totals
├── tests/api-smoke.js        # API + static storefront + demo admin smoke tests
├── server.js                 # Express app, APIs, admin login, static serving, 404
├── storage/                  # Created at runtime for demo-orders.json (gitignored)
├── api/ + vercel.json        # Optional Vercel deployment config
├── .env.example              # Environment variable reference only
└── package.json
```

---

## Notes on data and privacy

- This app has **no database, no customer accounts, no real order storage and no analytics**.
- The demo admin password is configured with environment variables. Only the resulting signed session cookie is kept in the admin browser.
- Pretend checkout summaries are stored in a local JSON file (`storage/demo-orders.json` by default) for the demo admin panel. They contain no name, email, phone, address or payment details and can be deleted at any time.
- Browser storage used by the storefront is `localStorage` for the bag (`sriram_hub_cart_v1`) and `sessionStorage` for the last demo confirmation (`sriram_hub_demo_order_v1`). Both stay on the visitor's device and can be cleared from browser settings.
- `.env` is ignored by git and is **not read automatically** by the app. Never commit real secrets.
- Legacy local database files under `data/` are ignored, unused by the app and were left untouched.
- The footer and top banner both carry the demo-store notice.
- The footer shows `srirammurthi2007@gmail.com` as a visible `mailto:` link. The only external links are the footer social icons (LinkedIn, Discord and YouTube); they open in a new tab with `rel="noopener noreferrer"` and are the only outbound URLs referenced by the storefront runtime.
- The admin panel uses no external fonts, scripts, images or trackers.

---

## Before publishing

1. **Run the checks:** `npm test` must print the build passing and `0 failed`. Both checks are self-contained and need no database or secrets.
2. **Review the diff:** `git status` and `git diff --stat` before committing. Never stage `.env`, `data/`, `storage/` or any real secret.
3. **Set the admin variables in production:** on your host, set a strong `ADMIN_PASSWORD` (8+ characters) and a long random `ADMIN_SESSION_SECRET` (16+ characters). Vercel sets `NODE_ENV=production` automatically. Never keep the local preview password or placeholder values on a public site. After changing environment variables, redeploy so the new values reach the running function.
4. **Decide on demo order storage:** local `storage/demo-orders.json` persists across restarts on a normal Node server. On serverless hosts (such as Vercel) the temp file is ephemeral and may reset or differ per instance; use a normal Node host if you want the demo order history to persist.
5. **Check the Google verification tag:** `public/index.html` still carries a `google-site-verification` meta tag from an earlier task. Keep it if it belongs to your Search Console property; otherwise replace or remove it.
6. **Set hosting environment:** `PORT` is optional (defaults to `3000`). For a Node host, use `npm start`. For Vercel, import the repo — `vercel.json` and `api/index.js` are included, keeping the serverless storage caveat above in mind.
7. **No secrets or real data to add:** the demo intentionally has no database, no real products, no payment keys and no customer data. Do not collect real orders or personal details with this demo checkout.
8. **Footer contact details:** the footer shows the contact email `srirammurthi2007@gmail.com` and keeps the existing LinkedIn, Discord and YouTube URLs as icons that open in new tabs. If the email or a profile changes, update `CONTACT_EMAIL` / `SOCIAL_LINKS` in `public/js/app.js`, `scripts/build.js` and `tests/api-smoke.js` together so the checks keep matching.
9. **Optional smoke check after deploy:** `BASE_URL=https://your-domain npm run test:api` runs the public catalogue, page and fake-checkout checks against the live deployment. Note that those checkout calls will add demo orders to that deployment's admin log. Admin sign-in checks are skipped against a remote URL because the deployment password is private.

### Troubleshooting "Admin panel is not configured on this deployment"

The admin API returns HTTP 503 with a non-secret diagnostic, for example:

```json
{
  "error": "Admin panel is not configured on this deployment: ADMIN_SESSION_SECRET is shorter than the required 16 characters. ...",
  "code": "ADMIN_PANEL_NOT_CONFIGURED",
  "admin": {
    "configured": false,
    "production": true,
    "usingFallback": false,
    "checks": { "ADMIN_PASSWORD": "ok", "ADMIN_SESSION_SECRET": "too_short" },
    "requirements": {
      "ADMIN_PASSWORD": { "minLength": 8 },
      "ADMIN_SESSION_SECRET": { "minLength": 16 }
    }
  }
}
```

`checks` can be `ok`, `missing` or `too_short`. `missing` means the running deployment cannot see a variable with that exact name (check the Vercel project, environment scope and spelling). `too_short` means the variable is set but does not meet the minimum length; update it in Vercel, then redeploy. Values are never returned.
````


---

## `public/index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Sriram Hub is a lighthearted men's wear demo store — shirts, t-shirts, jeans and jackets with a fake checkout. No real orders, payments or data.">
  <meta name="theme-color" content="#f4efe5">
  <meta name="google-site-verification" content="5c0c2EQXV47T7YLDu8wIJhG2UDaOcRXDT4twNfdFMRk">
  <title>Sriram Hub — Men's Wear Demo Store</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body data-page="home">
  <div class="demo-banner" role="note">Demo store for example purposes only — no real products, orders, payments or customer data.</div>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header id="site-header" class="site-header"></header>

  <main id="main-content">
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">Men's wear · Demo store</p>
          <h1 id="hero-title">Looks familiar.<br><span class="highlight">Feels fictional.</span></h1>
          <p class="hero-lead">Sriram Hub is a lighthearted men's wear demo store with the confidence of a big sportswear label and none of the real stuff. Shirts, tees, jeans and jackets — all pretend, all here for the vibes.</p>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg" href="/shop.html">Shop the collection</a>
            <a class="btn btn-ghost btn-lg" href="/shop.html?category=shirts">Start with shirts</a>
          </div>
          <ul class="hero-points">
            <li>4 categories</li>
            <li>12 fake products</li>
            <li>0 real payments</li>
          </ul>
        </div>

        <div class="hero-art" aria-hidden="true">
          <figure class="hero-tile hero-tile--one">
            <img src="/images/products/classic-denim-jacket.svg" alt="" width="300" height="375">
          </figure>
          <figure class="hero-tile hero-tile--two">
            <img src="/images/products/classic-crew-tee.svg" alt="" width="300" height="375">
          </figure>
          <figure class="hero-tile hero-tile--three">
            <img src="/images/products/relaxed-cargo-denim.svg" alt="" width="300" height="375">
          </figure>
          <span class="hero-sticker">100%<br>pretend</span>
        </div>
      </div>
    </section>

    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">
        <span>No real orders</span><span>No real payments</span><span>No data stored</span><span>Just a demo</span>
        <span>No real orders</span><span>No real payments</span><span>No data stored</span><span>Just a demo</span>
      </div>
    </div>

    <section class="section" aria-labelledby="categories-title">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">Pick your lane</p>
            <h2 id="categories-title">Shop by category</h2>
          </div>
          <a class="text-link" href="/shop.html">View everything <span aria-hidden="true">→</span></a>
        </div>
        <div id="category-grid" class="category-grid">
          <p class="loading-card">Loading categories…</p>
        </div>
      </div>
    </section>

    <section class="section section--tinted" aria-labelledby="featured-title">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">Fresh off the pretend rack</p>
            <h2 id="featured-title">Featured fits</h2>
          </div>
          <a class="text-link" href="/shop.html">See all 12 <span aria-hidden="true">→</span></a>
        </div>
        <div id="featured-grid" class="product-grid" aria-live="polite">
          <p class="loading-card">Loading featured products…</p>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="how-title">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">Zero-pressure shopping</p>
            <h2 id="how-title">How this demo works</h2>
          </div>
        </div>
        <ol class="steps-grid">
          <li class="step-card">
            <span class="step-number">01</span>
            <h3>Browse the rack</h3>
            <p>Filter by category, search by name or colour, and pick your size. Everything is stored in a small local catalogue.</p>
          </li>
          <li class="step-card">
            <span class="step-number">02</span>
            <h3>Fill a pretend bag</h3>
            <p>Your bag lives only in this browser. Update quantities, remove things, or walk away — nothing follows you around.</p>
          </li>
          <li class="step-card">
            <span class="step-number">03</span>
            <h3>Try the fake checkout</h3>
            <p>No address, no card, no account. One click gives you a demo confirmation and stores nothing on the server.</p>
          </li>
        </ol>
      </div>
    </section>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="/js/app.js" defer></script>
</body>
</html>
```


---

## `public/shop.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Browse all 12 fictional Sriram Hub menswear products. Filter by category, search by name or colour, and sort the demo collection.">
  <meta name="theme-color" content="#f4efe5">
  <title>Shop Men's Wear — Sriram Hub</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body data-page="shop">
  <div class="demo-banner" role="note">Demo store for example purposes only — no real products, orders, payments or customer data.</div>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header id="site-header" class="site-header"></header>

  <main id="main-content">
    <section class="page-head">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Shop</span>
        </nav>
        <p class="eyebrow">The full pretend range</p>
        <h1 id="shop-title">Shop all menswear</h1>
        <p id="shop-subtitle" class="page-subtitle">Twelve fictional favourites across shirts, t-shirts, jeans and jackets.</p>
      </div>
    </section>

    <section class="section section--tight" aria-label="Product catalogue">
      <div class="container shop-layout">
        <aside class="shop-sidebar" aria-label="Browse categories">
          <h2 class="filter-title">Categories</h2>
          <div id="category-filter" class="category-list" role="group" aria-label="Filter by category">
            <p class="side-loading">Loading…</p>
          </div>
          <div class="side-note">
            <strong>Friendly reminder</strong>
            <p>Sriram Hub is a demo store. Every product, price and review-free rating here is made up.</p>
          </div>
        </aside>

        <div class="shop-main">
          <form id="search-form" class="shop-toolbar" role="search">
            <label class="search-field" for="search-input">
              <span class="sr-only">Search products</span>
              <input id="search-input" name="search" type="search" placeholder="Search by name, colour or fabric…" autocomplete="off" maxlength="80">
            </label>
            <button type="submit" class="btn btn-primary">Search</button>
            <label class="sort-field" for="sort-select">
              <span>Sort</span>
              <select id="sort-select">
                <option value="featured">Featured</option>
                <option value="price_asc">Price: low to high</option>
                <option value="price_desc">Price: high to low</option>
                <option value="name">Name: A–Z</option>
              </select>
            </label>
          </form>

          <div class="results-bar">
            <p id="results-count" role="status" aria-live="polite">Loading products…</p>
            <button type="button" id="clear-filters" class="text-btn" hidden>Clear filters</button>
          </div>

          <div id="product-grid" class="product-grid" aria-live="polite">
            <p class="loading-card">Loading the pretend rack…</p>
          </div>

          <div id="shop-empty" class="empty-state" hidden>
            <p class="eyebrow">Nothing on this rail</p>
            <h2>No matches — yet.</h2>
            <p>Try a different search word or browse the whole (fictional) collection.</p>
            <button type="button" id="empty-clear" class="btn btn-primary">Show everything</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="/js/app.js" defer></script>
</body>
</html>
```


---

## `public/product.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="View a fictional Sriram Hub menswear product, choose a size and add it to your demo bag. No real orders or payments.">
  <meta name="theme-color" content="#f4efe5">
  <title>Product — Sriram Hub</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body data-page="product">
  <div class="demo-banner" role="note">Demo store for example purposes only — no real products, orders, payments or customer data.</div>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header id="site-header" class="site-header"></header>

  <main id="main-content" class="page-shell">
    <div class="container">
      <nav class="breadcrumbs" id="product-breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <a href="/shop.html">Shop</a>
      </nav>

      <div id="product-root" class="product-root" aria-live="polite">
        <p class="loading-card">Loading product…</p>
      </div>

      <section id="related-section" class="section related-section" aria-labelledby="related-title" hidden>
        <div class="section-head">
          <div>
            <p class="eyebrow">Keep browsing</p>
            <h2 id="related-title">More from this category</h2>
          </div>
          <a class="text-link" href="/shop.html">Shop all <span aria-hidden="true">→</span></a>
        </div>
        <div id="related-grid" class="product-grid"></div>
      </section>
    </div>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="/js/app.js" defer></script>
</body>
</html>
```


---

## `public/cart.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Review your pretend Sriram Hub bag. Your selection is saved only in this browser and nothing is sent until you try the fake checkout.">
  <meta name="theme-color" content="#f4efe5">
  <title>Your Bag — Sriram Hub</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body data-page="cart">
  <div class="demo-banner" role="note">Demo store for example purposes only — no real products, orders, payments or customer data.</div>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header id="site-header" class="site-header"></header>

  <main id="main-content">
    <section class="page-head page-head--compact">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Your bag</span>
        </nav>
        <p class="eyebrow">Your selection</p>
        <h1>Your bag</h1>
        <p class="page-subtitle">Saved only in this browser. No account, no server-side cart, no pressure.</p>
      </div>
    </section>

    <section class="section section--tight" aria-label="Shopping bag">
      <div class="container">
        <div id="cart-root" class="cart-layout" aria-live="polite">
          <p class="loading-card">Loading your bag…</p>
        </div>
      </div>
    </section>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="/js/app.js" defer></script>
</body>
</html>
```


---

## `public/checkout.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Sriram Hub's pretend checkout. No address, no card details and no real orders — just a friendly demo confirmation.">
  <meta name="theme-color" content="#f4efe5">
  <title>Demo Checkout — Sriram Hub</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body data-page="checkout">
  <div class="demo-banner" role="note">Demo store for example purposes only — no real products, orders, payments or customer data.</div>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header id="site-header" class="site-header"></header>

  <main id="main-content">
    <section class="page-head page-head--compact">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/cart.html">Your bag</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Checkout</span>
        </nav>
        <p class="eyebrow">Zero real payments</p>
        <h1>Demo checkout</h1>
        <p class="page-subtitle">This is the easy part: there are no forms to fill in. Review your pretend bag and press the button.</p>
      </div>
    </section>

    <section class="section section--tight" aria-label="Demo checkout">
      <div class="container">
        <div id="checkout-root" class="cart-layout" aria-live="polite">
          <p class="loading-card">Preparing your demo checkout…</p>
        </div>
      </div>
    </section>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="/js/app.js" defer></script>
</body>
</html>
```


---

## `public/order-success.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Your pretend Sriram Hub demo order confirmation. Nothing was charged, ordered or stored.">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#f4efe5">
  <title>Demo Order Placed — Sriram Hub</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body data-page="success">
  <div class="demo-banner" role="note">Demo store for example purposes only — no real products, orders, payments or customer data.</div>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header id="site-header" class="site-header"></header>

  <main id="main-content" class="page-shell">
    <div class="container">
      <div id="success-root" class="success-shell" aria-live="polite">
        <p class="loading-card">Loading your demo confirmation…</p>
      </div>
    </div>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="/js/app.js" defer></script>
</body>
</html>
```


---

## `public/404.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="That page is not part of the Sriram Hub demo store.">
  <meta name="robots" content="noindex">
  <title>Page Not Found — Sriram Hub</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body data-page="not-found">
  <div class="demo-banner" role="note">Demo store for example purposes only — no real products, orders, payments or customer data.</div>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header id="site-header" class="site-header"></header>

  <main id="main-content" class="page-shell">
    <div class="container">
      <div class="empty-state empty-state--page">
        <p class="eyebrow">404 · Wrong turn</p>
        <h1>This rail is empty.</h1>
        <p>The page you were looking for is not part of the Sriram Hub demo. Try the shop instead — it has exactly twelve pretend things.</p>
        <div class="empty-actions">
          <a class="btn btn-primary" href="/shop.html">Browse the collection</a>
          <a class="btn btn-ghost" href="/">Back to home</a>
        </div>
      </div>
    </div>
  </main>

  <footer id="site-footer" class="site-footer"></footer>

  <script src="/js/app.js" defer></script>
</body>
</html>
```


---

## `public/admin/index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#171613">
  <meta name="description" content="Separate demo admin panel for Sriram Hub. View pretend orders, totals and the catalogue.">
  <title>Admin — Sriram Hub Demo Store</title>
  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="stylesheet" href="/admin/admin.css">
</head>
<body data-admin-page>
  <!-- ------------------------------- Login view ------------------------------- -->
  <div id="login-view" class="login-view">
    <section class="login-card" aria-labelledby="login-title">
      <div class="login-brand">
        <img src="/images/logo.svg" alt="" width="46" height="46">
        <span class="login-brand-name">Sriram <em>Hub</em></span>
      </div>
      <p class="admin-kicker">Separate admin panel · Demo only</p>
      <h1 id="login-title">Admin sign in</h1>
      <p class="login-lead">View demo orders and pretend totals. No real orders, payments or customer data are collected.</p>

      <form id="login-form" class="login-form" novalidate>
        <label for="admin-password">Admin password</label>
        <div class="password-row">
          <input id="admin-password" name="password" type="password" autocomplete="current-password" required maxlength="200" placeholder="Enter admin password" aria-describedby="login-help login-error">
          <button class="ghost-btn" id="toggle-password" type="button" aria-label="Show password" aria-pressed="false">Show</button>
        </div>
        <p class="field-help" id="login-help">Local preview password: <code>sriram-demo-admin</code> unless <code>ADMIN_PASSWORD</code> is set.</p>
        <p class="form-error" id="login-error" role="alert" hidden></p>
        <p class="form-notice" id="login-notice" role="status" hidden></p>
        <button class="primary-btn" id="login-submit" type="submit">Sign in to demo admin</button>
      </form>

      <div class="login-foot">
        <a class="back-link" href="/">← Back to storefront</a>
        <span>Demo admin · No customer or payment data</span>
      </div>
    </section>
  </div>

  <!-- ----------------------------- Dashboard view ----------------------------- -->
  <div id="admin-app" class="admin-shell" hidden>
    <a class="admin-skip" href="#admin-main">Skip to admin content</a>

    <aside class="admin-side">
      <a class="admin-brand" href="/admin" aria-label="Sriram Hub admin home">
        <img src="/images/logo.svg" alt="" width="40" height="40">
        <span class="admin-brand-text">Sriram <em>Hub</em><small>Admin demo</small></span>
      </a>

      <nav class="admin-nav" aria-label="Admin sections">
        <a href="#overview" class="is-active" data-section-link="overview">Overview</a>
        <a href="#demo-orders" data-section-link="demo-orders">Demo orders</a>
        <a href="#catalogue" data-section-link="catalogue">Catalogue</a>
      </nav>

      <div class="admin-side-foot">
        <p class="side-note">Demo admin only. Orders are pretend records with no customer or payment details.</p>
        <a class="side-link" href="/" target="_blank" rel="noopener">Open storefront ↗</a>
        <button class="logout-btn" id="logout-btn" type="button">Sign out</button>
      </div>
    </aside>

    <div class="admin-body">
      <header class="admin-topbar">
        <div>
          <p class="admin-kicker">Demo admin panel</p>
          <h1>Store overview</h1>
        </div>
        <div class="topbar-actions">
          <span class="sync-status is-loading" id="sync-status" role="status" aria-live="polite">Checking session…</span>
          <button class="ghost-btn" id="refresh-btn" type="button">Refresh</button>
        </div>
      </header>

      <div class="admin-demo-banner" role="note">
        Demo admin — totals are pretend and no customer, address, email, phone or payment data is stored.
      </div>

      <main id="admin-main" class="admin-main">
        <section id="overview" class="admin-section" aria-labelledby="overview-title">
          <div class="section-title-row">
            <div>
              <p class="admin-kicker">At a glance</p>
              <h2 id="overview-title">Demo order summary</h2>
            </div>
            <span class="saved-note" id="saved-note">—</span>
          </div>

          <div class="stat-grid">
            <article class="stat-card">
              <p class="stat-label">Demo orders</p>
              <p class="stat-value" id="stat-orders">0</p>
              <p class="stat-hint">Pretend checkouts recorded</p>
            </article>
            <article class="stat-card stat-card--accent">
              <p class="stat-label">Pretend revenue</p>
              <p class="stat-value" id="stat-revenue">₹0</p>
              <p class="stat-hint">Sum of demo order totals</p>
            </article>
            <article class="stat-card">
              <p class="stat-label">Demo items sold</p>
              <p class="stat-value" id="stat-items">0</p>
              <p class="stat-hint">Total pretend quantity</p>
            </article>
            <article class="stat-card">
              <p class="stat-label">Average demo order</p>
              <p class="stat-value" id="stat-avg">₹0</p>
              <p class="stat-hint">Pretend average total</p>
            </article>
          </div>
        </section>

        <section id="demo-orders" class="admin-section" aria-labelledby="orders-title">
          <div class="section-title-row">
            <div>
              <p class="admin-kicker">Newest first</p>
              <h2 id="orders-title">Demo orders</h2>
            </div>
            <span class="pill" id="orders-count-pill">0 orders</span>
          </div>
          <div id="orders-content" class="panel" aria-live="polite">
            <p class="loading-state">Loading demo orders…</p>
          </div>
        </section>

        <section id="catalogue" class="admin-section" aria-labelledby="catalogue-title">
          <div class="section-title-row">
            <div>
              <p class="admin-kicker">Read-only · from src/catalog.js</p>
              <h2 id="catalogue-title">Catalogue</h2>
            </div>
            <span class="pill" id="catalogue-count-pill">0 products</span>
          </div>
          <div id="catalogue-grid" class="catalogue-grid">
            <p class="loading-state panel">Loading catalogue…</p>
          </div>
        </section>
      </main>

      <footer class="admin-footer">
        Sriram Hub demo admin · No real orders, payments or personal data.
      </footer>
    </div>
  </div>

  <div class="toast" id="admin-toast" role="status" aria-live="polite"></div>
  <script src="/admin/admin.js" defer></script>
</body>
</html>
```


---

## `public/admin/admin.css`

```css
/* Sriram Hub — separate demo admin panel styles */

:root {
  --bg: #f4efe5;
  --bg-2: #ebe3d5;
  --surface: #fffdf8;
  --ink: #171613;
  --ink-soft: #4e4a42;
  --muted: #766f62;
  --line: #d8cfbf;
  --accent: #cc3d12;
  --accent-dark: #a52d09;
  --accent-soft: #ffe3d8;
  --ok: #2f7d4f;
  --radius: 20px;
  --radius-sm: 13px;
  --shadow: 0 24px 64px rgba(23, 22, 19, 0.12);
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}

img {
  display: block;
  max-width: 100%;
}

button,
input {
  font: inherit;
}

a {
  color: inherit;
}

:focus-visible {
  outline: 3px solid #c2410c;
  outline-offset: 3px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* --------------------------------- Login view ------------------------------- */

.login-view {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  padding: 34px 16px;
  background:
    radial-gradient(circle at 12% 8%, rgba(204, 61, 18, 0.16), transparent 34%),
    radial-gradient(circle at 88% 92%, rgba(23, 22, 19, 0.09), transparent 36%),
    var(--bg);
}

.login-card {
  width: 100%;
  max-width: 468px;
  min-width: 0;
  padding: clamp(26px, 5vw, 42px);
  border: 1px solid var(--line);
  border-radius: 26px;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.login-brand,
.admin-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
}

.login-brand img {
  width: 46px;
  height: 46px;
  border-radius: 13px;
}

.login-brand-name {
  font-size: 24px;
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
}

.login-brand-name em,
.admin-brand em {
  color: var(--accent);
  font-style: normal;
}

.admin-kicker {
  margin: 22px 0 0;
  color: var(--accent-dark);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.13em;
  line-height: 1.4;
  text-transform: uppercase;
}

.login-card h1 {
  margin: 8px 0 10px;
  font-size: clamp(2rem, 6vw, 2.65rem);
  font-weight: 900;
  letter-spacing: -0.05em;
  line-height: 1.02;
}

.login-lead {
  margin: 0;
  color: var(--ink-soft);
  font-size: 14.5px;
  line-height: 1.6;
}

.login-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
  min-width: 0;
  margin-top: 26px;
}

.login-form label {
  font-size: 13px;
  font-weight: 750;
}

.password-row {
  display: flex;
  gap: 8px;
}

.password-row input {
  flex: 1 1 auto;
  min-width: 0;
  height: 48px;
  padding: 0 14px;
  border: 1.5px solid var(--line);
  border-radius: 12px;
  background: #fff;
  color: var(--ink);
  font-size: 15px;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.password-row input::placeholder {
  color: #9a9182;
}

.password-row input:focus {
  border-color: var(--ink);
  box-shadow: 0 0 0 3px rgba(23, 22, 19, 0.08);
  outline: none;
}

.ghost-btn,
.primary-btn,
.logout-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-weight: 750;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.ghost-btn {
  min-height: 44px;
  padding: 0 16px;
  border: 1.5px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-size: 13px;
}

.ghost-btn:hover {
  border-color: var(--ink);
  background: var(--bg);
}

.password-row .ghost-btn {
  height: 48px;
  min-height: 48px;
  border-radius: 12px;
  padding: 0 14px;
}

.primary-btn {
  width: 100%;
  min-height: 50px;
  margin-top: 4px;
  padding: 0 20px;
  border: 0;
  background: var(--accent);
  color: #fff;
  font-size: 15px;
}

.primary-btn:hover {
  background: var(--accent-dark);
  transform: translateY(-1px);
}

.primary-btn:disabled,
.ghost-btn:disabled {
  cursor: wait;
  opacity: 0.65;
  transform: none;
}

.field-help {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.field-help code {
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--bg-2);
  color: var(--ink);
  font-size: 11.5px;
  overflow-wrap: anywhere;
}

.form-error {
  margin: 2px 0 0;
  padding: 10px 12px;
  border: 1px solid #efb5a2;
  border-radius: 11px;
  background: #ffe8e0;
  color: #8c2508;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.5;
}

.form-notice {
  margin: 2px 0 0;
  padding: 10px 12px;
  border: 1px solid #b9d8c4;
  border-radius: 11px;
  background: #edf8f0;
  color: #1f5b36;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.5;
}

.login-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 11.5px;
}

.back-link {
  color: var(--ink);
  font-size: 13px;
  font-weight: 750;
  text-decoration: none;
  border-bottom: 1.5px solid var(--accent);
  line-height: 1.35;
}

.back-link:hover {
  color: var(--accent-dark);
}

/* -------------------------------- Admin shell ------------------------------- */

.admin-shell {
  position: relative;
  display: grid;
  grid-template-columns: 256px minmax(0, 1fr);
  min-height: 100vh;
  background: var(--bg);
}

.admin-skip {
  position: absolute;
  top: -60px;
  left: 14px;
  z-index: 200;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--ink);
  color: #fff;
  font-size: 13px;
  font-weight: 750;
  text-decoration: none;
}

.admin-skip:focus {
  top: 12px;
}

.admin-side {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: 26px;
  height: 100vh;
  padding: 24px 18px;
  background: #171613;
  color: #f4eee2;
}

.admin-brand {
  color: #f4eee2;
  padding: 2px 4px;
}

.admin-brand img {
  width: 40px;
  height: 40px;
  border-radius: 11px;
}

.admin-brand-text {
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1;
  text-transform: uppercase;
}

.admin-brand-text em {
  color: #ff7a54;
}

.admin-brand-text small {
  display: block;
  margin-top: 5px;
  color: rgba(244, 238, 226, 0.58);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.15em;
  line-height: 1;
}

.admin-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.admin-nav a {
  display: block;
  padding: 11px 13px;
  border-radius: 12px;
  color: rgba(244, 238, 226, 0.76);
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.admin-nav a:hover {
  background: rgba(244, 238, 226, 0.08);
  color: #fff;
}

.admin-nav a.is-active {
  background: #f4eee2;
  color: #171613;
}

.admin-nav a:focus-visible,
.admin-brand:focus-visible,
.side-link:focus-visible,
.logout-btn:focus-visible {
  outline-color: #ff9a75;
}

.admin-side-foot {
  display: grid;
  gap: 10px;
  margin-top: auto;
}

.side-note {
  margin: 0 0 4px;
  color: rgba(244, 238, 226, 0.55);
  font-size: 12px;
  line-height: 1.55;
}

.side-link {
  display: inline-flex;
  padding: 4px 0;
  color: #f4eee2;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  width: fit-content;
  border-bottom: 1px solid rgba(244, 238, 226, 0.34);
}

.side-link:hover {
  border-color: #ff7a54;
  color: #ffb59e;
}

.logout-btn {
  min-height: 42px;
  margin-top: 6px;
  padding: 0 16px;
  border: 1.5px solid rgba(244, 238, 226, 0.28);
  background: transparent;
  color: #f4eee2;
  font-size: 13.5px;
}

.logout-btn:hover {
  background: #f4eee2;
  color: #171613;
}

.admin-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0 clamp(18px, 3.2vw, 40px) 30px;
}

.admin-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 20px;
  padding: 28px 0 18px;
}

.admin-topbar .admin-kicker {
  margin-top: 0;
}

.admin-topbar h1 {
  margin: 5px 0 0;
  font-size: clamp(1.75rem, 3vw, 2.35rem);
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1.04;
}

.topbar-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.sync-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 650;
}

.sync-status::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ok);
}

.sync-status.is-loading::before {
  background: #c98a1b;
}

.sync-status.is-error::before {
  background: #b42318;
}

.admin-demo-banner {
  padding: 11px 15px;
  border: 1px solid #e8c6b6;
  border-radius: 14px;
  background: #fff3eb;
  color: #6f2f0f;
  font-size: 13px;
  line-height: 1.5;
}

.admin-main {
  display: flex;
  flex-direction: column;
  gap: 36px;
  padding-top: 28px;
}

.admin-section {
  scroll-margin-top: 18px;
}

.section-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 14px;
}

.section-title-row .admin-kicker {
  margin: 0;
  color: var(--muted);
  font-size: 11px;
}

.section-title-row h2 {
  margin: 4px 0 0;
  font-size: clamp(1.35rem, 2.2vw, 1.7rem);
  font-weight: 850;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.pill {
  display: inline-flex;
  align-items: center;
  min-height: 30px;
  padding: 0 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 12px;
  font-weight: 750;
  white-space: nowrap;
}

.saved-note {
  color: var(--muted);
  font-size: 12px;
}

/* ---------------------------------- Stats ---------------------------------- */

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.stat-card {
  padding: 18px 18px 16px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  box-shadow: 0 8px 22px rgba(23, 22, 19, 0.04);
  min-width: 0;
}

.stat-card--accent {
  border-color: #f0b9a6;
  background: linear-gradient(150deg, #fff8f2, #ffe9df);
}

.stat-label {
  margin: 0;
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.09em;
  line-height: 1.35;
  text-transform: uppercase;
}

.stat-value {
  margin: 9px 0 4px;
  font-size: clamp(1.55rem, 2.6vw, 2.05rem);
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1.05;
  overflow-wrap: anywhere;
}

.stat-hint {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.4;
}

/* ---------------------------------- Panels --------------------------------- */

.panel {
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  overflow: hidden;
}

.loading-state {
  margin: 0;
  padding: 28px 20px;
  color: var(--muted);
  font-size: 13.5px;
  text-align: center;
}

.empty-orders {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 42px 22px;
  text-align: center;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 4px;
  border-radius: 16px;
  background: var(--bg-2);
  color: var(--ink-soft);
}

.empty-icon svg {
  width: 26px;
  height: 26px;
}

.empty-orders h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 850;
  letter-spacing: -0.025em;
}

.empty-orders p {
  max-width: 430px;
  margin: 0;
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.55;
}

.primary-link {
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  margin-top: 8px;
  padding: 0 18px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 13.5px;
  font-weight: 750;
  text-decoration: none;
  transition: background-color 0.16s ease;
}

.primary-link:hover {
  background: var(--accent);
}

/* --------------------------------- Orders ---------------------------------- */

.panel--table {
  overflow: hidden;
}

.table-wrap {
  overflow-x: auto;
}

.orders-table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
}

.orders-table th {
  padding: 13px 16px;
  border-bottom: 1px solid var(--line);
  background: #faf5eb;
  color: var(--muted);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
}

.orders-table td {
  padding: 16px;
  border-bottom: 1px solid var(--line);
  font-size: 13.5px;
  vertical-align: top;
}

.orders-table tbody tr:last-child td {
  border-bottom: 0;
}

.orders-table .num {
  text-align: right;
}

.order-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.order-number {
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.order-badge {
  display: inline-flex;
  align-items: center;
  min-height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.order-items {
  display: grid;
  gap: 3px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  color: var(--ink-soft);
  font-size: 12.5px;
  line-height: 1.45;
}

.order-items .item-qty {
  color: var(--ink);
  font-weight: 800;
}

.order-items .item-size {
  color: var(--muted);
}

.order-date {
  display: block;
  color: var(--ink-soft);
  font-size: 13px;
  line-height: 1.45;
}

.order-total {
  display: block;
  font-size: 14.5px;
  font-weight: 850;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.order-breakdown {
  display: block;
  margin-top: 4px;
  color: var(--muted);
  font-size: 11.5px;
  white-space: nowrap;
}

/* -------------------------------- Catalogue -------------------------------- */

.catalogue-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 14px;
}

.catalogue-grid > .loading-state {
  grid-column: 1 / -1;
}

.catalogue-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  overflow: hidden;
}

.cat-media {
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  background: #efe8dc;
  overflow: hidden;
}

.cat-media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 8px;
}

.cat-body {
  padding: 14px;
}

.cat-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 6px;
}

.cat-tag,
.feat-tag {
  color: var(--muted);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1.4;
  text-transform: uppercase;
}

.feat-tag {
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-dark);
  letter-spacing: 0.05em;
}

.catalogue-card h3 {
  margin: 0 0 5px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.cat-price {
  margin: 0;
  font-size: 14px;
  font-weight: 850;
}

.cat-price s {
  margin-left: 4px;
  color: var(--muted);
  font-size: 12px;
  font-weight: 500;
}

.cat-meta {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.45;
}

/* --------------------------------- Footer/toast ----------------------------- */

.admin-footer {
  margin-top: auto;
  padding-top: 34px;
  color: var(--muted);
  font-size: 12px;
  text-align: center;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 150;
  max-width: calc(100% - 32px);
  padding: 11px 18px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 13px;
  font-weight: 650;
  text-align: center;
  box-shadow: var(--shadow);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 14px);
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.toast.is-visible {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* -------------------------------- Responsive -------------------------------- */

@media (max-width: 1060px) {
  .stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 880px) {
  .admin-shell {
    grid-template-columns: 1fr;
  }

  .admin-side {
    position: static;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px 14px;
    height: auto;
    padding: 14px 16px;
  }

  .admin-brand img {
    width: 36px;
    height: 36px;
  }

  .admin-brand-text {
    font-size: 18px;
  }

  .admin-nav {
    grid-column: 1 / -1;
    grid-row: 2;
    flex-direction: row;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: thin;
  }

  .admin-nav a {
    flex: 0 0 auto;
    padding: 9px 13px;
    font-size: 13px;
    white-space: nowrap;
  }

  .admin-side-foot {
    grid-column: 2;
    grid-row: 1;
    display: flex;
    align-items: center;
    margin: 0;
  }

  .side-note,
  .side-link {
    display: none;
  }

  .logout-btn {
    min-height: 38px;
    margin: 0;
    padding: 0 14px;
    font-size: 12.5px;
  }

  .admin-body {
    padding: 0 18px 26px;
  }

  .admin-topbar {
    padding-top: 20px;
  }
}

@media (max-width: 720px) {
  .admin-main {
    gap: 30px;
    padding-top: 22px;
  }

  .panel--table {
    border: 0;
    border-radius: 0;
    background: transparent;
    overflow: visible;
  }

  .table-wrap {
    overflow: visible;
  }

  .orders-table {
    display: block;
    min-width: 0;
  }

  .orders-table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  .orders-table tbody {
    display: grid;
    gap: 12px;
  }

  .orders-table tbody tr {
    display: block;
    padding: 14px;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--surface);
    box-shadow: 0 6px 18px rgba(23, 22, 19, 0.04);
  }

  .orders-table td {
    display: grid;
    grid-template-columns: 92px minmax(0, 1fr);
    gap: 10px;
    align-items: start;
    padding: 6px 0;
    border: 0;
    font-size: 13px;
    text-align: left;
  }

  .orders-table td::before {
    content: attr(data-label);
    padding-top: 2px;
    color: var(--muted);
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.08em;
    line-height: 1.4;
    text-transform: uppercase;
  }

  .orders-table td:first-child {
    display: block;
    padding-top: 0;
    padding-bottom: 10px;
    margin-bottom: 5px;
    border-bottom: 1px dashed var(--line);
  }

  .orders-table td:first-child::before {
    display: none;
  }

  .orders-table .num {
    text-align: left;
  }

  .orders-table .order-total,
  .orders-table .order-breakdown {
    grid-column: 2;
  }

  .order-breakdown {
    white-space: normal;
  }

  .catalogue-grid {
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 12px;
  }
}

@media (max-width: 520px) {
  .login-view {
    padding: 20px 12px;
  }

  .login-card {
    padding: 24px 18px;
    border-radius: 22px;
  }

  .login-foot {
    flex-direction: column;
    align-items: flex-start;
  }

  .admin-side {
    padding: 13px 14px;
  }

  .admin-body {
    padding: 0 14px 24px;
  }

  .admin-demo-banner {
    font-size: 12.5px;
    padding: 10px 12px;
  }

  .stat-grid {
    gap: 10px;
  }

  .stat-card {
    padding: 14px 13px;
    border-radius: 15px;
  }

  .stat-label {
    font-size: 10.5px;
  }

  .stat-hint {
    font-size: 11px;
  }

  .catalogue-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .cat-body {
    padding: 12px;
  }

  .catalogue-card h3 {
    font-size: 13.5px;
  }

  .orders-table td {
    grid-template-columns: 84px minmax(0, 1fr);
  }
}

@media (max-width: 360px) {
  .catalogue-grid {
    grid-template-columns: 1fr;
  }

  .stat-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition: none !important;
  }
}
```


---

## `public/admin/admin.js`

```js
/* Sriram Hub — separate demo admin panel runtime */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const loginView = $('#login-view');
  const appShell = $('#admin-app');
  const loginForm = $('#login-form');
  const passwordInput = $('#admin-password');
  const togglePasswordBtn = $('#toggle-password');
  const loginSubmit = $('#login-submit');
  const loginError = $('#login-error');
  const loginNotice = $('#login-notice');
  const logoutBtn = $('#logout-btn');
  const refreshBtn = $('#refresh-btn');
  const syncStatus = $('#sync-status');
  const statOrders = $('#stat-orders');
  const statRevenue = $('#stat-revenue');
  const statItems = $('#stat-items');
  const statAvg = $('#stat-avg');
  const savedNote = $('#saved-note');
  const ordersContent = $('#orders-content');
  const ordersCountPill = $('#orders-count-pill');
  const catalogueGrid = $('#catalogue-grid');
  const catalogueCountPill = $('#catalogue-count-pill');
  const toast = $('#admin-toast');

  const state = {
    orders: [],
    stats: null,
    products: [],
    loading: false,
  };
  let toastTimer = null;
  let sessionSequence = 0;
  let activeChecks = 0;

  /* --------------------------------- helpers --------------------------------- */

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => {
      switch (character) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        default:
          return '&#39;';
      }
    });
  }

  function formatINR(value) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Unknown time';
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function formatClock(date) {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  function setSyncStatus(kind, text) {
    if (!syncStatus) return;
    syncStatus.classList.remove('is-loading', 'is-error');
    if (kind === 'loading') syncStatus.classList.add('is-loading');
    if (kind === 'error') syncStatus.classList.add('is-error');
    syncStatus.textContent = text;
  }

  function showFormError(message) {
    if (loginError) {
      loginError.textContent = message || '';
      loginError.hidden = !message;
    }
    if (message && loginNotice) {
      loginNotice.textContent = '';
      loginNotice.hidden = true;
    }
  }

  function showFormNotice(message) {
    if (loginNotice) {
      loginNotice.textContent = message || '';
      loginNotice.hidden = !message;
    }
    if (message && loginError) {
      loginError.textContent = '';
      loginError.hidden = true;
    }
  }

  function setPasswordVisible(visible) {
    if (!passwordInput || !togglePasswordBtn) return;
    passwordInput.type = visible ? 'text' : 'password';
    togglePasswordBtn.textContent = visible ? 'Hide' : 'Show';
    togglePasswordBtn.setAttribute('aria-pressed', String(visible));
    togglePasswordBtn.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
  }

  function setActiveSection(sectionId) {
    $$('[data-section-link]').forEach((link) => {
      const active = link.dataset.sectionLink === sectionId;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  async function apiFetch(url, options = {}) {
    try {
      const response = await fetch(url, {
        credentials: 'same-origin',
        ...options,
        headers: {
          Accept: 'application/json',
          ...(options.headers || {}),
        },
      });
      const text = await response.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = null;
      }
      return { ok: response.ok, status: response.status, data };
    } catch {
      return {
        ok: false,
        status: 0,
        data: { error: 'Could not connect to the demo server. Please try again.' },
      };
    }
  }

  /* ------------------------------- view switching ---------------------------- */

  function showLogin(message = '', isNotice = false) {
    if (loginView) loginView.hidden = false;
    if (appShell) appShell.hidden = true;
    showFormError(isNotice ? '' : message);
    showFormNotice(isNotice ? message : '');
    setSyncStatus('loading', 'Checking session…');
    window.scrollTo(0, 0);
    if (message && passwordInput) passwordInput.focus();
  }

  function showDashboard() {
    if (loginView) loginView.hidden = true;
    if (appShell) appShell.hidden = false;
    showFormError('');
    showFormNotice('');
    window.scrollTo(0, 0);
  }

  /* --------------------------------- rendering ------------------------------- */

  function emptyOrdersMarkup() {
    return `<div class="empty-orders">
      <span class="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 13h6"/></svg>
      </span>
      <h3>No demo orders yet</h3>
      <p>Place a pretend order in the storefront checkout and it will appear here with its items and total. No customer details are collected.</p>
      <a class="primary-link" href="/shop.html">Open storefront shop</a>
    </div>`;
  }

  function orderRowMarkup(order) {
    const items = Array.isArray(order.items) ? order.items : [];
    const itemsMarkup = items
      .map(
        (item) => `<li><span class="item-qty">${escapeHtml(Number(item.quantity) || 0)}×</span> ${escapeHtml(item.name || item.slug || 'Demo item')} <span class="item-size">(${escapeHtml(item.size || '—')})</span></li>`
      )
      .join('');
    const shipping = Number(order.shipping) || 0;
    const total = Number(order.total) || 0;
    const subtotal = Number(order.subtotal) || 0;
    const dateTime = escapeHtml(order.created_at || '');
    return `<tr>
      <td data-label="Demo order">
        <div class="order-head">
          <strong class="order-number">${escapeHtml(order.order_number || 'DEMO-ORDER')}</strong>
          <span class="order-badge">Demo</span>
        </div>
        <ul class="order-items">${itemsMarkup || '<li>Demo items unavailable</li>'}</ul>
      </td>
      <td data-label="Placed">
        <time class="order-date" datetime="${dateTime}">${escapeHtml(formatDate(order.created_at))}</time>
      </td>
      <td data-label="Items">${escapeHtml(Number(order.item_count) || 0)}</td>
      <td data-label="Pretend total" class="num">
        <strong class="order-total">${escapeHtml(formatINR(total))}</strong>
        <span class="order-breakdown">Items ${escapeHtml(formatINR(subtotal))} · Delivery ${shipping === 0 ? 'Free' : escapeHtml(formatINR(shipping))}</span>
      </td>
    </tr>`;
  }

  function renderOrders() {
    const orders = state.orders;
    if (ordersCountPill) {
      ordersCountPill.textContent = `${orders.length} ${orders.length === 1 ? 'demo order' : 'demo orders'}`;
    }
    if (!ordersContent) return;
    if (orders.length === 0) {
      ordersContent.classList.remove('panel--table');
      ordersContent.innerHTML = emptyOrdersMarkup();
      return;
    }
    ordersContent.classList.add('panel--table');
    ordersContent.innerHTML = `<div class="table-wrap">
      <table class="orders-table">
        <caption class="sr-only">Saved demo orders, newest first</caption>
        <thead>
          <tr>
            <th scope="col">Demo order</th>
            <th scope="col">Placed</th>
            <th scope="col">Items</th>
            <th scope="col" class="num">Pretend total</th>
          </tr>
        </thead>
        <tbody>${orders.map(orderRowMarkup).join('')}</tbody>
      </table>
    </div>`;
  }

  function catalogueCardMarkup(product) {
    const sizes = Array.isArray(product.sizes) ? product.sizes.join(', ') : '';
    const image = product.image || '';
    const featured = product.featured ? '<span class="feat-tag">Featured</span>' : '';
    return `<article class="catalogue-card">
      <div class="cat-media">
        <img src="${escapeHtml(image)}" alt="${escapeHtml(product.name || 'Demo product')} placeholder illustration" width="300" height="375" loading="lazy" decoding="async">
      </div>
      <div class="cat-body">
        <div class="cat-top">
          <span class="cat-tag">${escapeHtml(product.category_name || product.category || 'Demo')}</span>
          ${featured}
        </div>
        <h3>${escapeHtml(product.name || 'Demo product')}</h3>
        <p class="cat-price">${escapeHtml(formatINR(product.price))}<s>${escapeHtml(formatINR(product.mrp))}</s></p>
        <p class="cat-meta">${escapeHtml(product.colour || 'Fictional colour')} · Sizes ${escapeHtml(sizes)}</p>
      </div>
    </article>`;
  }

  function renderCatalogue() {
    if (catalogueCountPill) {
      catalogueCountPill.textContent = `${state.products.length} ${state.products.length === 1 ? 'product' : 'products'}`;
    }
    if (!catalogueGrid) return;
    catalogueGrid.innerHTML = state.products.map(catalogueCardMarkup).join('');
  }

  function renderStats() {
    const stats = state.stats || {};
    if (statOrders) statOrders.textContent = String(Number(stats.order_count) || 0);
    if (statRevenue) statRevenue.textContent = formatINR(stats.pretend_revenue);
    if (statItems) statItems.textContent = String(Number(stats.items_sold) || 0);
    if (statAvg) statAvg.textContent = formatINR(stats.average_order);
    if (savedNote) {
      const max = Number(stats.max_saved_orders) || 200;
      savedNote.textContent = `Keeping the newest ${max} demo orders on this server`;
    }
  }

  function renderAll() {
    renderStats();
    renderOrders();
    renderCatalogue();
  }

  /* ---------------------------------- data ----------------------------------- */

  function applyData(data) {
    state.orders = Array.isArray(data.orders) ? data.orders : [];
    state.stats = data.stats || {};
    state.products = Array.isArray(data.products) ? data.products : [];
  }

  async function fetchAdminData() {
    const [ordersResult, catalogResult] = await Promise.all([
      apiFetch('/api/admin/orders'),
      apiFetch('/api/catalog'),
    ]);

    if (ordersResult.status === 401) return { unauthorized: true };
    if (!ordersResult.ok || !ordersResult.data || !ordersResult.data.ok) {
      return { error: (ordersResult.data && ordersResult.data.error) || 'Could not load demo orders.' };
    }
    if (!catalogResult.ok || !catalogResult.data) {
      return { error: (catalogResult.data && catalogResult.data.error) || 'Could not load the catalogue.' };
    }

    return {
      orders: ordersResult.data.orders || [],
      stats: ordersResult.data.stats || {},
      products: catalogResult.data.products || [],
    };
  }

  async function checkSession(mode = 'refresh') {
    const requestId = ++sessionSequence;
    activeChecks += 1;
    state.loading = true;
    if (refreshBtn) refreshBtn.disabled = true;
    if (mode !== 'initial') {
      setSyncStatus('loading', mode === 'login' ? 'Signing in…' : 'Refreshing…');
    }

    let result;
    try {
      result = await fetchAdminData();
    } finally {
      activeChecks = Math.max(0, activeChecks - 1);
      state.loading = activeChecks > 0;
      if (refreshBtn) refreshBtn.disabled = state.loading;
    }

    if (requestId !== sessionSequence) return false;

    if (result.unauthorized) {
      if (mode === 'login') {
        showLogin('Signed in, but the session cookie was not accepted. Check that cookies are enabled and try again.');
      } else if (mode === 'refresh') {
        showLogin('Your admin session has expired. Please sign in again.');
      } else {
        showLogin('');
      }
      return false;
    }

    if (result.error) {
      if (mode === 'refresh') {
        setSyncStatus('error', 'Refresh failed');
        showToast(result.error);
      } else {
        showLogin(result.error);
      }
      return false;
    }

    applyData(result);
    renderAll();
    showDashboard();
    setSyncStatus('ok', `Updated ${formatClock(new Date())}`);
    const hashSection = window.location.hash.replace('#', '');
    setActiveSection(['overview', 'demo-orders', 'catalogue'].includes(hashSection) ? hashSection : 'overview');
    return true;
  }

  /* ---------------------------------- events --------------------------------- */

  function bindEvents() {
    if (loginForm) {
      loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        showFormError('');
        const password = passwordInput ? passwordInput.value : '';
        if (!password) {
          showFormError('Enter the admin password.');
          if (passwordInput) passwordInput.focus();
          return;
        }

        if (loginSubmit) {
          loginSubmit.disabled = true;
          loginSubmit.textContent = 'Signing in…';
        }
        if (togglePasswordBtn) togglePasswordBtn.disabled = true;

        const result = await apiFetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });

        if (loginSubmit) {
          loginSubmit.disabled = false;
          loginSubmit.textContent = 'Sign in to demo admin';
        }
        if (togglePasswordBtn) togglePasswordBtn.disabled = false;

        if (result.ok && result.data && result.data.ok) {
          if (passwordInput) passwordInput.value = '';
          setPasswordVisible(false);
          const loaded = await checkSession('login');
          if (loaded) showToast('Signed in to the demo admin panel.');
          else if (passwordInput) passwordInput.focus();
        } else {
          showFormError((result.data && result.data.error) || 'Could not sign in. Please try again.');
          if (passwordInput) {
            passwordInput.focus();
            passwordInput.select();
          }
        }
      });
    }

    if (togglePasswordBtn) {
      togglePasswordBtn.addEventListener('click', () => {
        const show = passwordInput && passwordInput.type === 'password';
        setPasswordVisible(Boolean(show));
        if (passwordInput) passwordInput.focus();
      });
    }

    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        checkSession('refresh');
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        const originalLabel = logoutBtn.textContent;
        logoutBtn.disabled = true;
        logoutBtn.textContent = 'Signing out…';
        const result = await apiFetch('/api/admin/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: '{}',
        });
        logoutBtn.disabled = false;
        logoutBtn.textContent = originalLabel;

        state.orders = [];
        state.stats = null;
        state.products = [];
        sessionSequence += 1;
        if (loginForm) loginForm.reset();
        setPasswordVisible(false);
        const signedOut = Boolean(result.ok);
        showLogin(
          signedOut
            ? 'You have been signed out of the demo admin panel.'
            : 'Signed out on this page, but the server could not be reached to clear the cookie.',
          signedOut
        );
        showToast('Signed out of demo admin.');
      });
    }

    $$('[data-section-link]').forEach((link) => {
      link.addEventListener('click', () => {
        setActiveSection(link.dataset.sectionLink || 'overview');
      });
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && appShell && !appShell.hidden && !state.loading) {
        checkSession('refresh');
      }
    });
  }

  bindEvents();
  checkSession('initial');
})();
```


---

## `public/js/app.js`

```js
/* Sriram Hub — demo storefront runtime (catalogue, cart, rendering, fake checkout) */
(function () {
  'use strict';

  const CART_KEY = 'sriram_hub_cart_v1';
  const ORDER_KEY = 'sriram_hub_demo_order_v1';
  const DEFAULT_MAX_QTY = 10;
  const CONTACT_EMAIL = 'srirammurthi2007@gmail.com';

  /* Outbound social profiles shown as icon links in the footer of every page. */
  const SOCIAL_LINKS = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/srirammurthi0424',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    },
    {
      label: 'Discord',
      href: 'https://discord.com/channels/1585600795511095492/1585600796668727398',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@cartoonnetwork-tamil',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    },
  ];

  const FALLBACK_STORE = {
    name: 'Sriram Hub',
    description: "A lighthearted men's wear demo store.",
    demo_notice: 'Sriram Hub is a demo store for example purposes only. No real products, orders, payments or customer data.',
    currency: 'INR',
    currency_symbol: '₹',
    free_shipping_threshold: 1999,
    delivery_fee: 79,
    max_qty_per_item: DEFAULT_MAX_QTY,
  };

  const page = document.body.dataset.page || '';
  const state = {
    store: FALLBACK_STORE,
    categories: [],
    products: [],
    catalogPromise: null,
  };
  let memoryCart = [];
  let toastTimer = null;

  /* ------------------------------ DOM helpers ------------------------------ */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch]);

  const maxQty = () => Number(state.store.max_qty_per_item) || DEFAULT_MAX_QTY;

  function money(amount) {
    const value = Number(amount) || 0;
    try {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: state.store.currency || 'INR',
        maximumFractionDigits: 0,
      }).format(value);
    } catch {
      return `${state.store.currency_symbol || '₹'}${value.toLocaleString('en-IN')}`;
    }
  }

  function getCategory(slug) {
    return state.categories.find((category) => category.slug === slug) || null;
  }

  function categoryName(product) {
    return getCategory(product.category)?.name || product.category_name || product.category;
  }

  function sizeRange(sizes) {
    if (!Array.isArray(sizes) || sizes.length === 0) return '';
    if (sizes.length <= 2) return sizes.join(', ');
    return `${sizes[0]}–${sizes[sizes.length - 1]}`;
  }

  function productHref(product) {
    return `/product.html?slug=${encodeURIComponent(product.slug)}`;
  }

  function toast(message) {
    let el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  /* ---------------------------------- API ---------------------------------- */

  async function getCatalog() {
    if (!state.catalogPromise) {
      state.catalogPromise = fetch('/api/catalog', { headers: { Accept: 'application/json' } })
        .then(async (response) => {
          const data = await response.json().catch(() => null);
          if (!response.ok || !data) throw new Error('Could not load the demo catalogue.');
          return data;
        })
        .then((data) => {
          state.store = { ...FALLBACK_STORE, ...(data.store || {}) };
          state.categories = Array.isArray(data.categories) ? data.categories : [];
          state.products = Array.isArray(data.products) ? data.products : [];
          return data;
        })
        .catch((error) => {
          state.catalogPromise = null;
          throw error;
        });
    }
    return state.catalogPromise;
  }

  /* ---------------------------------- Cart --------------------------------- */

  function normalizeCartLine(line) {
    if (!line || typeof line !== 'object') return null;
    const slug = typeof line.slug === 'string' ? line.slug : '';
    const size = typeof line.size === 'string' ? line.size : '';
    const qty = Number(line.qty);
    if (!slug || !size || !Number.isInteger(qty) || qty < 1) return null;
    return { slug, size, qty: Math.min(maxQty(), qty) };
  }

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return memoryCart.map((line) => ({ ...line }));
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const lines = parsed.map(normalizeCartLine).filter(Boolean);
      memoryCart = lines.map((line) => ({ ...line }));
      return lines;
    } catch {
      return memoryCart.map((line) => ({ ...line }));
    }
  }

  function writeCart(cart) {
    const lines = (Array.isArray(cart) ? cart : []).map(normalizeCartLine).filter(Boolean);
    memoryCart = lines.map((line) => ({ ...line }));
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      /* Private mode or storage disabled: the in-memory cart still works for this page. */
    }
    updateCartBadge();
  }

  function addToCart(slug, size, qty) {
    const limit = maxQty();
    const cart = readCart();
    const existing = cart.find((line) => line.slug === slug && line.size === size);
    const nextQty = (existing ? existing.qty : 0) + qty;
    if (nextQty > limit) {
      return { ok: false, limit, current: existing ? existing.qty : 0 };
    }
    if (existing) existing.qty = nextQty;
    else cart.push({ slug, size, qty: nextQty });
    writeCart(cart);
    return { ok: true, quantity: nextQty };
  }

  function resolveCart() {
    const bySlug = new Map(state.products.map((product) => [product.slug, product]));
    const items = [];
    for (const line of readCart()) {
      const product = bySlug.get(line.slug);
      if (!product || !product.sizes.includes(line.size)) continue;
      const qty = Math.min(maxQty(), Math.max(1, line.qty));
      items.push({ product, size: line.size, qty, lineTotal: product.price * qty });
    }
    return items;
  }

  function totalsFor(items) {
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
    const threshold = Number(state.store.free_shipping_threshold) || 0;
    const fee = Number(state.store.delivery_fee) || 0;
    const shipping = items.length === 0 ? 0 : subtotal >= threshold ? 0 : fee;
    return { subtotal, itemCount, shipping, total: subtotal + shipping, threshold, fee };
  }

  function cartItemCount() {
    return readCart().reduce((sum, line) => sum + line.qty, 0);
  }

  function updateCartBadge() {
    const count = cartItemCount();
    const badge = $('#cart-badge');
    if (badge) {
      badge.textContent = String(count);
      badge.dataset.count = String(count);
    }
    const link = $('.cart-link');
    if (link) {
      link.setAttribute('aria-label', count === 0 ? 'Your bag, empty' : `Your bag, ${count} item${count === 1 ? '' : 's'}`);
    }
  }

  /* --------------------------------- Chrome -------------------------------- */

  function brandMarkup() {
    return `<a class="brand" href="/" aria-label="Sriram Hub home">
      <img src="/images/logo.svg" alt="" width="40" height="40">
      <span class="brand-name">Sriram <em>Hub</em></span>
    </a>`;
  }

  function socialLinksMarkup() {
    return SOCIAL_LINKS.map(
      (item) => `<li>
        <a class="social-link" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.label)} (opens in a new tab)" title="${escapeHtml(item.label)}">
          ${item.icon}
        </a>
      </li>`
    ).join('');
  }

  function contactEmailMarkup() {
    return `<a class="footer-email" href="mailto:${escapeHtml(CONTACT_EMAIL)}" aria-label="Email Sriram Hub at ${escapeHtml(CONTACT_EMAIL)}" title="Email Sriram Hub">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
      <span>${escapeHtml(CONTACT_EMAIL)}</span>
    </a>`;
  }

  function renderChrome() {
    const header = $('#site-header');
    const footer = $('#site-footer');
    const onShop = page === 'shop';
    const currentCategory = onShop ? (new URLSearchParams(location.search).get('category') || '').toLowerCase() : '';

    if (header) {
      const navItems = [
        { label: 'Home', href: '/', key: 'home' },
        { label: 'Shop all', href: '/shop.html', key: 'shop', all: true },
        ...state.categories.map((category) => ({
          label: category.name,
          href: `/shop.html?category=${encodeURIComponent(category.slug)}`,
          key: `category-${category.slug}`,
          category: category.slug,
        })),
      ];

      const links = navItems
        .map((item) => {
          let active = false;
          if (item.key === 'home') active = page === 'home';
          if (onShop && item.all) active = !currentCategory;
          if (onShop && item.category) active = currentCategory === item.category;
          const attrs = [
            item.key === 'shop' ? 'data-nav="shop"' : '',
            item.category ? `data-category="${escapeHtml(item.category)}"` : '',
            active ? 'class="is-active" aria-current="page"' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return `<li><a href="${item.href}" ${attrs}>${escapeHtml(item.label)}</a></li>`;
        })
        .join('');

      header.innerHTML = `<div class="container header-inner">
        ${brandMarkup()}
        <nav class="primary-nav" id="primary-nav" aria-label="Primary">
          <ul>${links}</ul>
        </nav>
        <div class="header-actions">
          <form class="header-search" action="/shop.html" method="get" role="search">
            <label class="sr-only" for="header-search-input">Search products</label>
            <input id="header-search-input" name="search" type="search" placeholder="Search…" maxlength="80" autocomplete="off">
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
          </form>
          <a class="cart-link" href="/cart.html" aria-label="Your bag, empty">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            <span class="cart-link-label">Bag</span>
            <span class="cart-badge" id="cart-badge" data-count="0" aria-hidden="true">0</span>
          </a>
          <button class="nav-toggle" id="nav-toggle" type="button" aria-controls="primary-nav" aria-expanded="false" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>`;
      bindNavigation();
    }

    if (footer) {
      const year = new Date().getFullYear();
      const categoryLinks = state.categories
        .map((category) => `<li><a href="/shop.html?category=${encodeURIComponent(category.slug)}">${escapeHtml(category.name)}</a></li>`)
        .join('');
      footer.innerHTML = `<div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            ${brandMarkup()}
            <p>${escapeHtml(state.store.description)}</p>
          </div>
          <div class="footer-col">
            <h3>Shop</h3>
            <ul>${categoryLinks}<li><a href="/shop.html">Shop all</a></li></ul>
          </div>
          <div class="footer-col">
            <h3>Demo</h3>
            <ul>
              <li><a href="/cart.html">Your bag</a></li>
              <li><a href="/checkout.html">Demo checkout</a></li>
              <li><a href="/#how-title">How it works</a></li>
              <li><a href="/admin">Admin panel</a></li>
            </ul>
          </div>
        </div>
        <p class="footer-demo-note">${escapeHtml(state.store.demo_notice)}</p>
        <div class="footer-bottom">
          <span class="footer-copy">© ${year} Sriram Hub. A fictional demo store.</span>
          <div class="footer-contact">
            ${contactEmailMarkup()}
            <div class="footer-socials">
              <span class="footer-social-label" id="footer-social-label">Follow</span>
              <ul class="social-links" aria-labelledby="footer-social-label">
                ${socialLinksMarkup()}
              </ul>
            </div>
          </div>
        </div>
      </div>`;
    }

    updateCartBadge();
  }

  function bindNavigation() {
    const header = $('#site-header');
    const toggle = $('#nav-toggle');
    const nav = $('#primary-nav');
    if (!header || !toggle || !nav) return;

    const setOpen = (open) => {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', () => setOpen(!header.classList.contains('nav-open')));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    header.addEventListener('click', (event) => {
      if (!header.classList.contains('nav-open')) return;
      if (!event.target.closest('.primary-nav') && !event.target.closest('#nav-toggle')) setOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1040 && header.classList.contains('nav-open')) setOpen(false);
    });
  }

  function markShopNav(categorySlug) {
    const shopAll = $('.primary-nav a[data-nav="shop"]');
    if (shopAll) {
      shopAll.classList.toggle('is-active', !categorySlug);
      if (!categorySlug) shopAll.setAttribute('aria-current', 'page');
      else shopAll.removeAttribute('aria-current');
    }
    $$('.primary-nav a[data-category]').forEach((link) => {
      const active = Boolean(categorySlug) && link.dataset.category === categorySlug;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  /* ------------------------------ Product cards ----------------------------- */

  function productCard(product) {
    const href = productHref(product);
    const discount = product.discount_percent > 0 ? `<span class="badge-sale">${product.discount_percent}% off</span>` : '';
    return `<article class="product-card">
      <a class="product-media" href="${href}" aria-label="${escapeHtml(product.name)}">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} in ${escapeHtml(product.colour)} — illustration" width="600" height="750" loading="lazy">
        ${discount}
      </a>
      <div class="product-info">
        <p class="product-cat">${escapeHtml(categoryName(product))}</p>
        <h3 class="product-name"><a href="${href}">${escapeHtml(product.name)}</a></h3>
        <p class="product-meta">${escapeHtml(product.colour)} · Sizes ${escapeHtml(sizeRange(product.sizes))}</p>
        <p class="price-row">
          <span class="price">${money(product.price)}</span>
          <span class="mrp">${money(product.mrp)}</span>
        </p>
      </div>
    </article>`;
  }

  function showFatalError(message) {
    const main = $('#main-content');
    if (!main) return;
    const wrap = document.createElement('div');
    wrap.className = 'container';
    wrap.innerHTML = `<div class="empty-state" style="margin-top:24px">
      <p class="eyebrow">Demo hiccup</p>
      <h2>Could not load the shop</h2>
      <p>${escapeHtml(message || 'Please check that the demo server is running and try again.')}</p>
      <div class="empty-actions"><a class="btn btn-primary" href="/">Reload the demo</a></div>
    </div>`;
    main.prepend(wrap);
  }

  /* ---------------------------------- Home --------------------------------- */

  function initHome() {
    const featured = state.products.filter((product) => product.featured).slice(0, 8);
    const featuredGrid = $('#featured-grid');
    if (featuredGrid) {
      featuredGrid.innerHTML = featured.length
        ? featured.map(productCard).join('')
        : '<p class="loading-card">No featured products yet — check back after the build script runs.</p>';
    }

    const categoryGrid = $('#category-grid');
    if (categoryGrid) {
      categoryGrid.innerHTML = state.categories
        .map((category) => {
          const items = state.products.filter((product) => product.category === category.slug);
          const cover = (items.find((product) => product.featured) || items[0])?.image || '/images/logo.svg';
          return `<a class="category-card" href="/shop.html?category=${encodeURIComponent(category.slug)}">
            <div class="category-media">
              <img src="${escapeHtml(cover)}" alt="${escapeHtml(category.name)} illustration" width="600" height="750" loading="lazy">
              <span class="category-count">${items.length} products</span>
            </div>
            <div class="category-body">
              <h3>${escapeHtml(category.name)}</h3>
              <p>${escapeHtml(category.blurb)}</p>
              <span class="category-link">Shop ${escapeHtml(category.name.toLowerCase())} <span aria-hidden="true">→</span></span>
            </div>
          </a>`;
        })
        .join('');
    }
  }

  /* ---------------------------------- Shop --------------------------------- */

  const SORT_OPTIONS = ['featured', 'price_asc', 'price_desc', 'name'];

  function initShop() {
    const searchForm = $('#search-form');
    const searchInput = $('#search-input');
    const sortSelect = $('#sort-select');
    const categoryWrap = $('#category-filter');
    const grid = $('#product-grid');
    const empty = $('#shop-empty');
    const emptyClear = $('#empty-clear');
    const clearBtn = $('#clear-filters');
    const countEl = $('#results-count');
    const titleEl = $('#shop-title');
    const subtitleEl = $('#shop-subtitle');

    const filters = { category: '', search: '', sort: 'featured' };

    function readFiltersFromUrl() {
      const params = new URLSearchParams(location.search);
      const category = (params.get('category') || '').toLowerCase();
      const search = (params.get('search') || '').trim().slice(0, 80);
      const sort = (params.get('sort') || 'featured').toLowerCase();
      return {
        category: getCategory(category) ? category : '',
        search,
        sort: SORT_OPTIONS.includes(sort) ? sort : 'featured',
      };
    }

    function buildUrl() {
      const params = new URLSearchParams();
      if (filters.category) params.set('category', filters.category);
      if (filters.search) params.set('search', filters.search);
      if (filters.sort !== 'featured') params.set('sort', filters.sort);
      const query = params.toString();
      return `${location.pathname}${query ? `?${query}` : ''}`;
    }

    function filteredProducts() {
      let list = state.products.map((product) => ({ ...product }));

      if (filters.category) {
        list = list.filter((product) => product.category === filters.category);
      }
      if (filters.search) {
        const needle = filters.search.toLowerCase();
        list = list.filter((product) =>
          [product.name, product.description, product.colour, categoryName(product), product.material]
            .join(' ')
            .toLowerCase()
            .includes(needle)
        );
      }

      const byName = (a, b) => a.name.localeCompare(b.name);
      const sorters = {
        featured: (a, b) =>
          Number(b.featured) - Number(a.featured) || a.category.localeCompare(b.category) || byName(a, b),
        price_asc: (a, b) => a.price - b.price || byName(a, b),
        price_desc: (a, b) => b.price - a.price || byName(a, b),
        name: byName,
      };
      list.sort(sorters[filters.sort]);
      return list;
    }

    function makeCategoryButtons() {
      const allButton = `<button type="button" class="category-btn" data-category="" aria-pressed="false">
        <span>All menswear</span><span class="category-count">${state.products.length}</span>
      </button>`;
      const categoryButtons = state.categories
        .map((category) => {
          const count = state.products.filter((product) => product.category === category.slug).length;
          return `<button type="button" class="category-btn" data-category="${escapeHtml(category.slug)}" aria-pressed="false">
            <span>${escapeHtml(category.name)}</span><span class="category-count">${count}</span>
          </button>`;
        })
        .join('');
      categoryWrap.innerHTML = allButton + categoryButtons;
    }

    function syncControls() {
      if (document.activeElement !== searchInput && searchInput.value !== filters.search) {
        searchInput.value = filters.search;
      }
      sortSelect.value = filters.sort;
      $$('.category-btn', categoryWrap).forEach((button) => {
        const active = (button.dataset.category || '') === filters.category;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      clearBtn.hidden = !(filters.category || filters.search || filters.sort !== 'featured');
    }

    function updateHeading(resultCount) {
      const category = getCategory(filters.category);
      const defaultSubtitle = 'Twelve fictional favourites across shirts, t-shirts, jeans and jackets.';
      if (filters.search) {
        titleEl.textContent = `Results for “${filters.search}”`;
        document.title = `Search: ${filters.search} — Sriram Hub`;
      } else if (category) {
        titleEl.textContent = category.name;
        document.title = `${category.name} — Sriram Hub`;
      } else {
        titleEl.textContent = 'Shop all menswear';
        document.title = "Shop Men's Wear — Sriram Hub";
      }

      if (filters.search) {
        subtitleEl.textContent = `Searching the demo rack for “${filters.search}”${category ? ` in ${category.name}` : ''}.`;
      } else if (category) {
        subtitleEl.textContent = category.blurb;
      } else {
        subtitleEl.textContent = defaultSubtitle;
      }

      countEl.textContent = `Showing ${resultCount} of ${state.products.length} pretend products`;
    }

    function render(historyMode = null) {
      const products = filteredProducts();
      updateHeading(products.length);

      grid.innerHTML = products.map(productCard).join('');
      grid.hidden = products.length === 0;
      empty.hidden = products.length !== 0;
      syncControls();
      markShopNav(filters.category);

      if (historyMode === 'push' || historyMode === 'replace') {
        const nextUrl = buildUrl();
        const currentUrl = `${location.pathname}${location.search}`;
        if (nextUrl !== currentUrl) {
          if (historyMode === 'push') history.pushState({}, '', nextUrl);
          else history.replaceState({}, '', nextUrl);
        }
      }
    }

    function resetFilters() {
      filters.category = '';
      filters.search = '';
      filters.sort = 'featured';
      render('push');
    }

    Object.assign(filters, readFiltersFromUrl());
    makeCategoryButtons();
    syncControls();
    render();

    categoryWrap.addEventListener('click', (event) => {
      const button = event.target.closest('.category-btn');
      if (!button) return;
      filters.category = button.dataset.category || '';
      render('push');
    });

    sortSelect.addEventListener('change', () => {
      filters.sort = SORT_OPTIONS.includes(sortSelect.value) ? sortSelect.value : 'featured';
      render('push');
    });

    let debounceTimer = null;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        filters.search = searchInput.value.trim().slice(0, 80);
        render('replace');
      }, 180);
    });

    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearTimeout(debounceTimer);
      filters.search = searchInput.value.trim().slice(0, 80);
      render('push');
    });

    clearBtn.addEventListener('click', resetFilters);
    emptyClear.addEventListener('click', resetFilters);

    window.addEventListener('popstate', () => {
      Object.assign(filters, readFiltersFromUrl());
      render();
    });
  }

  /* --------------------------------- Product -------------------------------- */

  function initProduct() {
    const slug = (new URLSearchParams(location.search).get('slug') || '').trim().toLowerCase();
    const product = state.products.find((item) => item.slug === slug);
    const root = $('#product-root');
    const breadcrumbs = $('#product-breadcrumbs');
    const relatedSection = $('#related-section');
    const relatedGrid = $('#related-grid');

    if (!product) {
      document.title = 'Product Not Found — Sriram Hub';
      breadcrumbs.innerHTML = `<a href="/">Home</a><span aria-hidden="true">/</span><a href="/shop.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">Not found</span>`;
      root.innerHTML = `<div class="empty-state empty-state--page">
        <p class="eyebrow">404 · Off the rack</p>
        <h2>We couldn't find that product.</h2>
        <p>It may have been a very convincing imaginary friend. Browse the twelve demo products that do exist.</p>
        <div class="empty-actions">
          <a class="btn btn-primary" href="/shop.html">Browse the collection</a>
          <a class="btn btn-ghost" href="/">Back to home</a>
        </div>
      </div>`;
      return;
    }

    const category = getCategory(product.category);
    const catName = categoryName(product);
    const discount = product.discount_percent > 0 ? `<span class="save-badge">Save ${product.discount_percent}%</span>` : '';
    const sizeButtonsHtml = product.sizes
      .map((size) => `<button type="button" class="size-btn" data-size="${escapeHtml(size)}" aria-pressed="false">${escapeHtml(size)}</button>`)
      .join('');

    document.title = `${product.name} — Sriram Hub`;
    markShopNav(product.category);
    breadcrumbs.innerHTML = `<a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <a href="/shop.html">Shop</a>
      <span aria-hidden="true">/</span>
      <a href="/shop.html?category=${encodeURIComponent(product.category)}">${escapeHtml(catName)}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(product.name)}</span>`;

    root.innerHTML = `<article class="pdp">
      <div class="pdp-media">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} in ${escapeHtml(product.colour)} — generic illustration" width="600" height="750">
      </div>
      <div class="pdp-info">
        <p class="eyebrow">${escapeHtml(catName)} · Demo product</p>
        <h1>${escapeHtml(product.name)}</h1>
        <div class="pdp-price-row">
          <span class="pdp-price">${money(product.price)}</span>
          <span class="pdp-mrp">${money(product.mrp)}</span>
          ${discount}
        </div>
        <p class="pdp-note">Fictional price · no real taxes, shipping or payments</p>
        <p class="pdp-description">${escapeHtml(product.description)}</p>

        <div class="option-group">
          <div class="option-head">
            <span class="option-label" id="size-label">Select size</span>
            <span class="option-value">Colour: ${escapeHtml(product.colour)}</span>
          </div>
          <div class="size-options" role="group" aria-labelledby="size-label">${sizeButtonsHtml}</div>
        </div>

        <div class="buy-row">
          <div class="qty-stepper" role="group" aria-label="Quantity">
            <button type="button" class="qty-btn" id="qty-minus" aria-label="Decrease quantity" disabled>−</button>
            <span class="qty-value" id="qty-value" aria-live="polite">1</span>
            <button type="button" class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-primary btn-lg" id="add-to-bag">Add to bag</button>
        </div>

        <ul class="pdp-perks">
          <li>Available sizes: ${escapeHtml(product.sizes.join(', '))}. Pick any — stock is fictional.</li>
          <li>Your bag is saved only in this browser. No account needed.</li>
          <li>Fake checkout means no address, card, UPI or personal details.</li>
        </ul>

        <dl class="specs">
          <div class="spec-row"><dt>Category</dt><dd>${escapeHtml(catName)}</dd></div>
          <div class="spec-row"><dt>Colour</dt><dd>${escapeHtml(product.colour)}</dd></div>
          <div class="spec-row"><dt>Material</dt><dd>${escapeHtml(product.material)}</dd></div>
          <div class="spec-row"><dt>Fit</dt><dd>${escapeHtml(product.fit)}</dd></div>
          <div class="spec-row"><dt>Care</dt><dd>${escapeHtml(product.care)}</dd></div>
          <div class="spec-row"><dt>Sizes</dt><dd>${escapeHtml(product.sizes.join(', '))}</dd></div>
        </dl>
      </div>
    </article>`;

    const sizeButtons = $$('.size-btn', root);
    const qtyMinus = $('#qty-minus', root);
    const qtyPlus = $('#qty-plus', root);
    const qtyValue = $('#qty-value', root);
    const addButton = $('#add-to-bag', root);
    let selectedSize = '';
    let qty = 1;

    function syncQty() {
      qtyValue.textContent = String(qty);
      qtyMinus.disabled = qty <= 1;
      qtyPlus.disabled = qty >= maxQty();
    }

    sizeButtons.forEach((button) => {
      button.addEventListener('click', () => {
        selectedSize = button.dataset.size;
        sizeButtons.forEach((candidate) => {
          candidate.setAttribute('aria-pressed', String(candidate === button));
        });
      });
    });

    qtyMinus.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      syncQty();
    });

    qtyPlus.addEventListener('click', () => {
      qty = Math.min(maxQty(), qty + 1);
      syncQty();
    });

    addButton.addEventListener('click', () => {
      if (!selectedSize) {
        toast('Pick a size first.');
        sizeButtons[0]?.focus();
        return;
      }
      const result = addToCart(product.slug, selectedSize, qty);
      if (!result.ok) {
        toast(`The demo bag allows up to ${result.limit} of this size — you already have ${result.current}.`);
        return;
      }
      toast(`Added ${qty} × ${product.name} (${selectedSize}) to your bag.`);
    });

    syncQty();

    const related = state.products.filter(
      (item) => item.category === product.category && item.slug !== product.slug
    );
    if (relatedSection && relatedGrid) {
      relatedSection.hidden = related.length === 0;
      relatedGrid.innerHTML = related.map(productCard).join('');
    }
  }

  /* ---------------------------------- Cart --------------------------------- */

  function cartItemMarkup(item) {
    const { product, size, qty, lineTotal } = item;
    const href = productHref(product);
    return `<article class="cart-item" data-slug="${escapeHtml(product.slug)}" data-size="${escapeHtml(size)}">
      <a class="cart-item-media" href="${href}" tabindex="-1" aria-hidden="true">
        <img src="${escapeHtml(product.image)}" alt="" width="600" height="750" loading="lazy">
      </a>
      <div class="cart-item-info">
        <p class="product-cat">${escapeHtml(categoryName(product))}</p>
        <h3><a href="${href}">${escapeHtml(product.name)}</a></h3>
        <p class="cart-item-meta">Size ${escapeHtml(size)} · ${escapeHtml(product.colour)}</p>
        <p class="cart-item-price">${money(product.price)} <span class="mrp">${money(product.mrp)}</span></p>
        <div class="cart-item-controls">
          <div class="qty-stepper qty-stepper--sm" role="group" aria-label="Quantity for ${escapeHtml(product.name)}, size ${escapeHtml(size)}">
            <button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity" ${qty <= 1 ? 'disabled' : ''}>−</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity" ${qty >= maxQty() ? 'disabled' : ''}>+</button>
          </div>
          <button type="button" class="remove-btn" data-action="remove" aria-label="Remove ${escapeHtml(product.name)}, size ${escapeHtml(size)} from bag">Remove</button>
        </div>
      </div>
      <div class="cart-item-total" aria-label="Line total">${money(lineTotal)}</div>
    </article>`;
  }

  function initCart() {
    const root = $('#cart-root');

    function render() {
      const items = resolveCart();
      if (items.length === 0) {
        root.classList.add('is-single');
        root.innerHTML = `<div class="empty-state">
          <p class="eyebrow">Nothing here yet</p>
          <h2>Your bag is feeling light.</h2>
          <p>Add a shirt, a tee, some jeans or a jacket from the demo collection. Everything is pretend, including the total.</p>
          <a class="btn btn-primary" href="/shop.html">Browse the collection</a>
        </div>`;
        return;
      }

      root.classList.remove('is-single');
      const totals = totalsFor(items);
      const remaining = Math.max(0, totals.threshold - totals.subtotal);
      const progress =
        totals.threshold > 0
          ? totals.subtotal >= totals.threshold
            ? 100
            : Math.min(99, Math.floor((totals.subtotal / totals.threshold) * 100))
          : 100;
      const hint =
        remaining > 0
          ? `Add <strong>${money(remaining)}</strong> more for pretend free delivery.`
          : `You've unlocked <strong>pretend free delivery</strong>.`;

      root.innerHTML = `<div class="cart-items" aria-label="Items in your bag">
          ${items.map(cartItemMarkup).join('')}
        </div>
        <aside class="summary-card" aria-label="Order summary">
          <h2>Order summary</h2>
          <div class="summary-list">
            <div class="summary-row"><span>Items (${totals.itemCount})</span><span>${money(totals.subtotal)}</span></div>
            <div class="summary-row"><span>Pretend delivery</span><span>${totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span></div>
            <div class="summary-row summary-row--total"><span>Total</span><span>${money(totals.total)}</span></div>
          </div>
          <div class="shipping-hint">
            ${hint}
            <div class="progress" aria-hidden="true"><span style="width:${progress}%"></span></div>
          </div>
          <div class="summary-actions">
            <a class="btn btn-primary btn-block" href="/checkout.html">Proceed to demo checkout</a>
            <a class="btn btn-ghost btn-block" href="/shop.html">Keep browsing</a>
          </div>
          <p class="summary-note">Your bag is saved only in this browser. Totals are estimates and are recalculated (still pretend) at checkout.</p>
        </aside>`;
    }

    root.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const itemEl = button.closest('.cart-item');
      if (!itemEl) return;

      const slug = itemEl.dataset.slug;
      const size = itemEl.dataset.size;
      const cart = readCart();
      const index = cart.findIndex((line) => line.slug === slug && line.size === size);
      if (index === -1) {
        render();
        return;
      }

      const action = button.dataset.action;
      if (action === 'inc') cart[index].qty = Math.min(maxQty(), cart[index].qty + 1);
      else if (action === 'dec') cart[index].qty = Math.max(1, cart[index].qty - 1);
      else if (action === 'remove') {
        cart.splice(index, 1);
        toast('Removed from your bag.');
      }
      writeCart(cart);
      render();
    });

    render();
  }

  /* -------------------------------- Checkout ------------------------------- */

  function initCheckout() {
    const root = $('#checkout-root');
    let busy = false;

    function checkoutItemMarkup(item) {
      const { product, size, qty, lineTotal } = item;
      return `<div class="checkout-item">
        <img src="${escapeHtml(product.image)}" alt="" width="600" height="750" loading="lazy">
        <div>
          <h3>${escapeHtml(product.name)}</h3>
          <p>Size ${escapeHtml(size)} · ${escapeHtml(product.colour)} · Qty ${qty}</p>
        </div>
        <span class="checkout-item-total">${money(lineTotal)}</span>
      </div>`;
    }

    function render() {
      const items = resolveCart();
      if (items.length === 0) {
        root.classList.add('is-single');
        root.innerHTML = `<div class="empty-state">
          <p class="eyebrow">Your bag is empty</p>
          <h2>Nothing to pretend-buy yet.</h2>
          <p>Add something fictional to your bag and come back — the demo checkout will be ready.</p>
          <a class="btn btn-primary" href="/shop.html">Browse the collection</a>
        </div>`;
        return;
      }

      root.classList.remove('is-single');
      const totals = totalsFor(items);
      root.innerHTML = `<section class="checkout-panel" aria-labelledby="checkout-title">
          <p class="eyebrow">Step 1 of 1</p>
          <h2 id="checkout-title">Nothing to fill in. Nice.</h2>
          <p>This demo checkout has no address form, no account and no payment fields. Press the button and the demo server will recalculate a pretend total from the catalogue.</p>
          <ul class="checkout-points">
            <li><span><strong>No payment details:</strong> card numbers, UPI IDs and passwords have no business here.</span></li>
            <li><span><strong>No customer data:</strong> we do not ask for your name, email, phone or address.</span></li>
            <li><span><strong>No saved order:</strong> the confirmation lives only in this browser tab.</span></li>
          </ul>
          <div class="checkout-items" aria-label="Items in this demo order">
            ${items.map(checkoutItemMarkup).join('')}
          </div>
          <div id="checkout-error" class="checkout-error" role="alert" hidden></div>
        </section>
        <aside class="summary-card" aria-label="Order summary">
          <h2>Order summary</h2>
          <div class="summary-list">
            <div class="summary-row"><span>Items (${totals.itemCount})</span><span>${money(totals.subtotal)}</span></div>
            <div class="summary-row"><span>Pretend delivery</span><span>${totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span></div>
            <div class="summary-row summary-row--total"><span>Pretend total</span><span>${money(totals.total)}</span></div>
          </div>
          <div class="summary-actions">
            <button type="button" class="btn btn-primary btn-lg btn-block" id="place-demo-order">Place demo order</button>
            <a class="btn btn-ghost btn-block" href="/cart.html">Back to bag</a>
          </div>
          <p class="summary-note">No money moves. No order is created. No data is stored.</p>
        </aside>`;

      $('#place-demo-order').addEventListener('click', placeOrder);
    }

    async function placeOrder() {
      if (busy) return;
      const items = resolveCart();
      if (items.length === 0) {
        render();
        return;
      }

      busy = true;
      const button = $('#place-demo-order');
      const errorBox = $('#checkout-error');
      if (errorBox) errorBox.hidden = true;
      if (button) {
        button.disabled = true;
        button.textContent = 'Placing pretend order…';
      }

      try {
        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            items: items.map((item) => ({
              slug: item.product.slug,
              size: item.size,
              quantity: item.qty,
            })),
          }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data || !data.ok) {
          throw new Error((data && data.error) || 'The demo checkout could not be completed.');
        }
        try {
          sessionStorage.setItem(ORDER_KEY, JSON.stringify(data));
        } catch {
          /* If session storage is blocked, the success page simply shows its friendly fallback. */
        }
        writeCart([]);
        location.href = '/order-success.html';
      } catch (error) {
        busy = false;
        if (button) {
          button.disabled = false;
          button.textContent = 'Place demo order';
        }
        if (errorBox) {
          errorBox.textContent = error.message || 'Something went wrong. Please try again.';
          errorBox.hidden = false;
        }
        toast(error.message || 'Demo checkout failed.');
      }
    }

    render();
  }

  /* ------------------------------ Order success ----------------------------- */

  function initSuccess() {
    const root = $('#success-root');
    let order = null;
    try {
      const raw = sessionStorage.getItem(ORDER_KEY);
      order = raw ? JSON.parse(raw) : null;
    } catch {
      order = null;
    }

    if (!order || !order.ok || !order.summary || !Array.isArray(order.summary.items)) {
      document.title = 'No Demo Order Yet — Sriram Hub';
      root.innerHTML = `<div class="empty-state">
        <p class="eyebrow">No demo order yet</p>
        <h2>Nothing to confirm.</h2>
        <p>This page shows a confirmation after you complete the pretend checkout. Your bag, if you have one, is still waiting in this browser.</p>
        <div class="empty-actions">
          <a class="btn btn-primary" href="/cart.html">Open your bag</a>
          <a class="btn btn-ghost" href="/shop.html">Browse the collection</a>
        </div>
      </div>`;
      return;
    }

    const summary = order.summary;
    const orderNumber = order.order_number || 'DEMO-ORDER';
    document.title = `Demo Order ${orderNumber} — Sriram Hub`;

    const itemRows = summary.items
      .map(
        (item) => `<div class="success-item">
          <span>${escapeHtml(item.name)} · Size ${escapeHtml(item.size)} × ${Number(item.quantity) || 0}</span>
          <span>${money(item.line_total)}</span>
        </div>`
      )
      .join('');

    root.innerHTML = `<div class="success-card">
      <div class="success-check" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
      </div>
      <p class="eyebrow">Pretend order complete</p>
      <h1>Demo order placed!</h1>
      <p>${escapeHtml(order.message || 'Demo order placed! This is a pretend confirmation.')} Nothing was charged, ordered or saved on the server.</p>
      <span class="success-number">${escapeHtml(orderNumber)}</span>
      <div class="success-summary" aria-label="Demo order summary">
        ${itemRows}
        <div class="success-item"><span>Pretend delivery</span><span>${Number(summary.shipping) === 0 ? 'Free' : money(summary.shipping)}</span></div>
        <div class="success-total"><span>Pretend total</span><span>${money(summary.total)}</span></div>
      </div>
      <p>${escapeHtml(order.notice || state.store.demo_notice)}</p>
      <div class="success-actions">
        <a class="btn btn-primary" href="/shop.html">Keep browsing</a>
        <a class="btn btn-ghost" href="/">Back to home</a>
      </div>
    </div>`;
  }

  /* ---------------------------------- Boot --------------------------------- */

  async function boot() {
    try {
      await getCatalog();
    } catch (error) {
      state.store = { ...FALLBACK_STORE };
      renderChrome();
      showFatalError(error.message);
      return;
    }

    renderChrome();

    const initializers = {
      home: initHome,
      shop: initShop,
      product: initProduct,
      cart: initCart,
      checkout: initCheckout,
      success: initSuccess,
    };

    const init = initializers[page];
    if (!init) return;

    try {
      await init();
    } catch (error) {
      console.error(error);
      showFatalError(error && error.message ? error.message : undefined);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
```


---

## `public/css/styles.css`

```css
/* Sriram Hub — demo storefront styles */

:root {
  --bg: #f4efe5;
  --bg-2: #ebe3d5;
  --surface: #fffdf8;
  --ink: #171613;
  --ink-soft: #4e4a42;
  --muted: #766f62;
  --line: #d8cfbf;
  --accent: #cc3d12;
  --accent-dark: #a52d09;
  --accent-soft: #ffe3d8;
  --success: #1f7a4d;
  --radius: 20px;
  --radius-sm: 12px;
  --shadow: 0 18px 44px rgba(23, 22, 19, 0.09);
  --wrap: 1180px;
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

main {
  flex: 1 0 auto;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

h1,
h2,
h3,
p,
figure,
dl,
dd {
  margin: 0;
}

ul,
ol {
  margin: 0;
  padding: 0;
}

a {
  color: inherit;
}

button,
input,
select,
textarea {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

[hidden] {
  display: none !important;
}

:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: fixed;
  top: -100px;
  left: 16px;
  z-index: 200;
  padding: 10px 16px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}

.skip-link:focus {
  top: 12px;
}

.container {
  width: min(calc(100% - 40px), var(--wrap));
  margin-inline: auto;
}

/* ------------------------------- Demo banner ------------------------------- */

.demo-banner {
  background: var(--ink);
  color: #fffaf0;
  padding: 8px 16px;
  text-align: center;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 1.45;
}

/* --------------------------------- Buttons --------------------------------- */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 22px;
  border: 2px solid transparent;
  border-radius: 999px;
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  transition: transform 0.18s ease, background-color 0.18s ease, color 0.18s ease,
    border-color 0.18s ease, box-shadow 0.18s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(0);
}

.btn-primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  box-shadow: 0 6px 0 rgba(23, 22, 19, 0.16);
}

.btn-primary:hover {
  background: var(--accent-dark);
  border-color: var(--accent-dark);
}

.btn-ghost {
  background: transparent;
  border-color: var(--ink);
  color: var(--ink);
}

.btn-ghost:hover {
  background: var(--ink);
  color: var(--bg);
}

.btn-lg {
  padding: 15px 28px;
  font-size: 16px;
}

.btn-sm {
  padding: 8px 16px;
  font-size: 13.5px;
}

.btn-block {
  width: 100%;
}

.btn[disabled],
.btn[aria-disabled="true"] {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-dark);
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
}

.text-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.text-btn {
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent-dark);
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.text-btn:hover {
  color: var(--ink);
}

/* --------------------------------- Header ---------------------------------- */

.site-header {
  position: sticky;
  top: 0;
  z-index: 60;
  background: rgba(244, 239, 229, 0.94);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(12px);
}

.header-inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 72px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
  text-decoration: none;
}

.brand img {
  width: 40px;
  height: 40px;
  border-radius: 11px;
}

.brand-name {
  font-size: 21px;
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
}

.brand-name em {
  color: var(--accent);
  font-style: normal;
}

.primary-nav {
  flex: 1 1 auto;
  display: flex;
  justify-content: center;
}

.primary-nav ul {
  display: flex;
  align-items: center;
  gap: 2px;
  list-style: none;
}

.primary-nav a {
  display: block;
  padding: 8px 11px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.primary-nav a:hover {
  background: rgba(23, 22, 19, 0.07);
}

.primary-nav a[aria-current="page"],
.primary-nav a.is-active {
  background: var(--ink);
  color: var(--bg);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
}

.header-search {
  display: flex;
  align-items: center;
  width: 178px;
  padding: 3px 3px 3px 14px;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  transition: border-color 0.18s ease, width 0.2s ease;
}

.header-search:focus-within {
  border-color: var(--ink);
  width: 214px;
}

.header-search input {
  width: 100%;
  min-width: 0;
  padding: 6px 4px;
  border: 0;
  background: transparent;
  font-size: 13.5px;
  outline: none;
}

.header-search button {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: var(--ink);
  color: var(--bg);
}

.header-search button:hover {
  background: var(--accent);
  color: #fff;
}

.cart-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 14px;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.cart-link:hover {
  background: var(--ink);
  color: var(--bg);
}

.cart-badge {
  display: inline-grid;
  place-items: center;
  min-width: 21px;
  height: 21px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 11.5px;
  font-weight: 800;
  line-height: 1;
}

.cart-badge[data-count="0"] {
  display: none;
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 42px;
  height: 42px;
  padding: 0 10px;
  border: 1.5px solid var(--ink);
  border-radius: 50%;
  background: transparent;
}

.nav-toggle span {
  display: block;
  height: 2px;
  border-radius: 2px;
  background: var(--ink);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.site-header.nav-open .nav-toggle span:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.site-header.nav-open .nav-toggle span:nth-child(2) {
  opacity: 0;
}

.site-header.nav-open .nav-toggle span:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

/* ---------------------------------- Hero ----------------------------------- */

.hero {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
  background:
    radial-gradient(circle at 12% 18%, rgba(204, 61, 18, 0.11), transparent 36%),
    radial-gradient(circle at 88% 80%, rgba(23, 22, 19, 0.07), transparent 40%),
    var(--bg);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  gap: clamp(28px, 5vw, 64px);
  align-items: center;
  padding: clamp(46px, 6vw, 86px) 0 clamp(56px, 7vw, 92px);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 12px;
  padding: 5px 12px;
  border: 1px solid rgba(204, 61, 18, 0.28);
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
}

.hero h1 {
  font-size: clamp(3.1rem, 7.2vw, 6.1rem);
  font-weight: 900;
  letter-spacing: -0.06em;
  line-height: 0.88;
  text-transform: uppercase;
}

.hero h1 .highlight {
  color: var(--accent);
}

.hero-lead {
  max-width: 560px;
  margin-top: 22px;
  color: var(--ink-soft);
  font-size: clamp(1rem, 1.3vw, 1.13rem);
  line-height: 1.65;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.hero-points {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 28px;
  list-style: none;
  color: var(--ink-soft);
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.hero-points li {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.hero-points li::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.hero-art {
  position: relative;
  min-height: 540px;
}

.hero-art::before {
  content: "";
  position: absolute;
  inset: 9% 4% 7% 9%;
  border-radius: 44% 56% 58% 42% / 48% 44% 56% 52%;
  background: var(--accent-soft);
  transform: rotate(-7deg);
}

.hero-tile {
  position: absolute;
  overflow: hidden;
  border: 2px solid var(--ink);
  border-radius: 22px;
  background: var(--surface);
  box-shadow: 8px 8px 0 var(--ink);
}

.hero-tile img {
  width: 100%;
  height: auto;
}

.hero-tile--one {
  top: 0;
  left: 0;
  z-index: 2;
  width: 56%;
  transform: rotate(-3deg);
}

.hero-tile--two {
  top: 9%;
  right: 0;
  z-index: 3;
  width: 46%;
  transform: rotate(3.5deg);
}

.hero-tile--three {
  bottom: 0;
  left: 21%;
  z-index: 4;
  width: 49%;
  transform: rotate(-1.5deg);
}

.hero-sticker {
  position: absolute;
  top: 45%;
  right: 1%;
  z-index: 5;
  display: grid;
  place-items: center;
  width: 92px;
  height: 92px;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  box-shadow: 4px 4px 0 var(--ink);
  font-size: 12.5px;
  font-weight: 900;
  letter-spacing: 0.06em;
  line-height: 1.15;
  text-align: center;
  text-transform: uppercase;
  transform: rotate(9deg);
}

/* --------------------------------- Ticker ---------------------------------- */

.ticker {
  overflow: hidden;
  background: var(--ink);
  color: var(--bg);
}

.ticker-track {
  display: flex;
  width: max-content;
  padding: 12px 0;
  animation: ticker-scroll 30s linear infinite;
}

.ticker-track span {
  display: inline-flex;
  align-items: center;
  color: #f8f2e6;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ticker-track span::after {
  content: "✦";
  margin: 0 24px;
  color: var(--accent-soft);
  font-size: 12px;
}

@keyframes ticker-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* -------------------------------- Sections --------------------------------- */

.section {
  padding: clamp(56px, 7vw, 92px) 0;
}

.section--tight {
  padding: clamp(30px, 4vw, 46px) 0 clamp(56px, 7vw, 86px);
}

.section--tinted {
  background: var(--bg-2);
  border-block: 1px solid var(--line);
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 28px;
}

.section-head h2 {
  font-size: clamp(1.9rem, 3.6vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 0.95;
  text-transform: uppercase;
}

.page-head {
  padding: 34px 0 32px;
  border-bottom: 1px solid var(--line);
  background: linear-gradient(180deg, var(--bg-2), var(--bg));
}

.page-head--compact {
  padding-bottom: 26px;
}

.page-head h1 {
  margin: 0 0 12px;
  font-size: clamp(2.5rem, 5.2vw, 4.4rem);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 0.94;
  text-transform: uppercase;
}

.page-subtitle {
  max-width: 640px;
  color: var(--ink-soft);
  font-size: clamp(15px, 1.3vw, 17px);
}

.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 600;
}

.breadcrumbs a {
  text-decoration: none;
}

.breadcrumbs a:hover {
  color: var(--accent-dark);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.page-shell {
  padding: 28px 0 clamp(56px, 7vw, 92px);
}

/* ----------------------------- Category cards ------------------------------ */

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.category-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 2px solid var(--ink);
  border-radius: var(--radius);
  background: var(--surface);
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category-card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 7px 7px 0 var(--ink);
}

.category-media {
  position: relative;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  border-bottom: 2px solid var(--ink);
  background: var(--bg-2);
}

.category-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.category-card:hover .category-media img {
  transform: scale(1.045);
}

.category-count {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--bg);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.03em;
}

.category-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 16px 18px 18px;
}

.category-body h3 {
  font-size: 1.45rem;
  font-weight: 900;
  letter-spacing: -0.035em;
  line-height: 1;
  text-transform: uppercase;
}

.category-body p {
  flex: 1;
  margin: 8px 0 14px;
  color: var(--ink-soft);
  font-size: 13.5px;
  line-height: 1.5;
}

.category-link {
  color: var(--accent-dark);
  font-size: 13px;
  font-weight: 800;
}

/* ------------------------------ Product cards ------------------------------ */

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  border-color: var(--ink);
  box-shadow: 0 14px 30px rgba(23, 22, 19, 0.09);
  transform: translateY(-3px);
}

.product-media {
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--bg-2);
}

.product-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.product-card:hover .product-media img {
  transform: scale(1.035);
}

.badge-sale {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 9px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.04em;
  line-height: 1.3;
}

.product-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 14px 15px 16px;
}

.product-cat {
  color: var(--muted);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.13em;
  line-height: 1.3;
  text-transform: uppercase;
}

.product-name {
  margin: 5px 0 6px;
  font-size: 1.03rem;
  font-weight: 800;
  letter-spacing: -0.015em;
  line-height: 1.25;
}

.product-name a {
  text-decoration: none;
}

.product-name a:hover {
  color: var(--accent-dark);
}

.product-meta {
  margin-bottom: 11px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.45;
}

.price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  margin-top: auto;
}

.price {
  font-size: 1.05rem;
  font-weight: 900;
  letter-spacing: -0.02em;
}

.mrp {
  color: var(--muted);
  font-size: 12.5px;
  text-decoration: line-through;
}

.loading-card {
  grid-column: 1 / -1;
  padding: 34px 20px;
  border: 1px dashed var(--line);
  border-radius: 18px;
  background: var(--surface);
  color: var(--muted);
  font-size: 14px;
  text-align: center;
}

/* --------------------------------- Steps ----------------------------------- */

.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  list-style: none;
  counter-reset: none;
}

.step-card {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.step-number {
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  height: 44px;
  margin-bottom: 28px;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 13px;
  font-weight: 900;
}

.step-card h3 {
  margin-bottom: 8px;
  font-size: 1.3rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  text-transform: uppercase;
}

.step-card p {
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 1.6;
}

/* ---------------------------------- Shop ----------------------------------- */

.shop-layout {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}

.shop-sidebar {
  position: sticky;
  top: 94px;
}

.filter-title {
  margin-bottom: 12px;
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.category-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 11px 14px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  font-size: 14.5px;
  font-weight: 700;
  text-align: left;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.category-btn:hover {
  border-color: var(--line);
  background: var(--surface);
}

.category-btn .category-count {
  position: static;
  padding: 2px 8px;
  background: rgba(23, 22, 19, 0.08);
  color: var(--ink-soft);
  font-size: 11px;
}

.category-btn.is-active {
  background: var(--ink);
  color: var(--bg);
}

.category-btn.is-active .category-count {
  background: var(--accent);
  color: #fff;
}

.side-note {
  margin-top: 20px;
  padding: 16px;
  border: 1px solid rgba(204, 61, 18, 0.25);
  border-radius: 16px;
  background: var(--accent-soft);
  font-size: 13px;
  line-height: 1.55;
}

.side-note strong {
  display: block;
  margin-bottom: 3px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.side-note p {
  color: var(--ink-soft);
}

.side-loading {
  color: var(--muted);
  font-size: 13.5px;
}

.shop-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
}

.search-field {
  flex: 1 1 240px;
  min-width: 0;
}

.search-field input {
  width: 100%;
  padding: 11px 18px;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--bg);
  font-size: 14.5px;
  outline: none;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.search-field input:focus {
  border-color: var(--ink);
  background: var(--surface);
}

.sort-field {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

.sort-field select {
  padding: 10px 14px;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--bg);
  font-size: 13.5px;
  font-weight: 600;
}

.results-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin: 0 4px 16px;
}

#results-count {
  color: var(--ink-soft);
  font-size: 13.5px;
  font-weight: 650;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: clamp(34px, 6vw, 64px) 24px;
  border: 2px dashed var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  text-align: center;
}

.empty-state h2,
.empty-state h1 {
  margin-bottom: 10px;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1;
  text-transform: uppercase;
}

.empty-state p:not(.eyebrow) {
  max-width: 460px;
  color: var(--ink-soft);
  font-size: 15px;
}

.empty-state .btn,
.empty-actions {
  margin-top: 22px;
}

.empty-state--page {
  max-width: 720px;
  margin: clamp(24px, 5vw, 60px) auto;
}

.empty-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

/* ------------------------------ Product detail ----------------------------- */

.product-root {
  margin-top: 22px;
}

.pdp {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: clamp(28px, 5vw, 62px);
  align-items: start;
}

.pdp-media {
  position: sticky;
  top: 98px;
  overflow: hidden;
  border: 2px solid var(--ink);
  border-radius: 26px;
  background: var(--bg-2);
  box-shadow: 10px 10px 0 var(--ink);
}

.pdp-media img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.pdp-info {
  padding-top: 4px;
}

.pdp-info h1 {
  margin: 0 0 14px;
  font-size: clamp(2.2rem, 4.2vw, 3.7rem);
  font-weight: 900;
  letter-spacing: -0.05em;
  line-height: 0.93;
  text-transform: uppercase;
}

.pdp-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 12px;
}

.pdp-price {
  font-size: clamp(1.7rem, 3vw, 2.25rem);
  font-weight: 900;
  letter-spacing: -0.035em;
  line-height: 1;
}

.pdp-mrp {
  color: var(--muted);
  font-size: 1.05rem;
  text-decoration: line-through;
}

.save-badge {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}

.pdp-note {
  margin-top: 8px;
  color: var(--muted);
  font-size: 12.5px;
}

.pdp-description {
  margin: 20px 0 24px;
  color: var(--ink-soft);
  font-size: 1.02rem;
  line-height: 1.68;
}

.option-group {
  margin-bottom: 20px;
}

.option-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.option-label {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.option-value {
  color: var(--ink-soft);
  font-size: 13px;
  font-weight: 650;
}

.size-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.size-btn {
  min-width: 52px;
  padding: 10px 13px;
  border: 1.5px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  font-size: 14px;
  font-weight: 750;
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.size-btn:hover {
  border-color: var(--ink);
}

.size-btn[aria-pressed="true"] {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--bg);
}

.buy-row {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 12px;
  margin-top: 22px;
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  overflow: hidden;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
}

.qty-btn {
  width: 42px;
  height: 46px;
  border: 0;
  background: transparent;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
}

.qty-btn:hover {
  background: var(--bg-2);
}

.qty-btn[disabled] {
  opacity: 0.35;
  cursor: not-allowed;
}

.qty-value {
  min-width: 32px;
  font-size: 15px;
  font-weight: 800;
  text-align: center;
}

.buy-row .btn {
  flex: 1 1 210px;
  min-height: 48px;
}

.qty-stepper--sm {
  border-color: var(--line);
}

.qty-stepper--sm .qty-btn {
  width: 34px;
  height: 34px;
  font-size: 17px;
}

.qty-stepper--sm .qty-value {
  min-width: 26px;
  font-size: 13.5px;
}

.pdp-perks {
  display: grid;
  gap: 7px;
  margin-top: 22px;
  list-style: none;
  color: var(--ink-soft);
  font-size: 13.5px;
}

.pdp-perks li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.pdp-perks li::before {
  content: "✓";
  flex: 0 0 auto;
  color: var(--accent-dark);
  font-weight: 900;
}

.specs {
  margin-top: 26px;
  padding-top: 6px;
  border-top: 1px solid var(--line);
}

.spec-row {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  gap: 12px;
  padding: 11px 0;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
}

.spec-row dt {
  font-weight: 800;
}

.spec-row dd {
  color: var(--ink-soft);
}

.related-section {
  margin-top: clamp(56px, 7vw, 88px);
  padding: 0;
}

/* ---------------------------------- Cart ----------------------------------- */

.cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 28px;
  align-items: start;
}

.cart-layout.is-single {
  grid-template-columns: minmax(0, 1fr);
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.cart-item {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) auto;
  gap: 16px;
  align-items: center;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
}

.cart-item-media {
  display: block;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg-2);
}

.cart-item-media img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.cart-item-info h3 {
  margin: 4px 0 6px;
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: -0.015em;
  line-height: 1.25;
}

.cart-item-info h3 a {
  text-decoration: none;
}

.cart-item-info h3 a:hover {
  color: var(--accent-dark);
}

.cart-item-meta {
  color: var(--ink-soft);
  font-size: 13px;
}

.cart-item-price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 8px;
  margin-top: 4px;
  font-size: 14px;
  font-weight: 800;
}

.cart-item-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
}

.remove-btn {
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent-dark);
  font-size: 12.5px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.remove-btn:hover {
  color: var(--ink);
}

.cart-item-total {
  align-self: center;
  font-size: 1.08rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.summary-card {
  position: sticky;
  top: 96px;
  padding: 22px;
  border: 2px solid var(--ink);
  border-radius: 22px;
  background: var(--surface);
  box-shadow: 8px 8px 0 var(--ink);
}

.summary-card h2 {
  font-size: 1.3rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  text-transform: uppercase;
}

.summary-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 16px 0;
  padding-bottom: 16px;
  border-bottom: 1px dashed var(--line);
}

.summary-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  color: var(--ink-soft);
  font-size: 14px;
}

.summary-row strong {
  color: var(--ink);
}

.summary-row--total {
  margin-top: 2px;
  padding-top: 14px;
  border-top: 1px dashed var(--line);
  color: var(--ink);
  font-size: 1rem;
  font-weight: 900;
}

.summary-row--total span:last-child {
  font-size: 1.4rem;
  letter-spacing: -0.03em;
}

.shipping-hint {
  margin-bottom: 14px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--ink-soft);
  font-size: 12.5px;
  line-height: 1.5;
}

.shipping-hint strong {
  color: var(--ink);
}

.progress {
  height: 6px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(23, 22, 19, 0.12);
}

.progress span {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
}

.summary-note {
  margin-top: 12px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}

.summary-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 18px;
}

/* -------------------------------- Checkout --------------------------------- */

.checkout-panel {
  padding: clamp(20px, 3vw, 30px);
  border: 1px solid var(--line);
  border-radius: 22px;
  background: var(--surface);
}

.checkout-panel h2 {
  margin-bottom: 8px;
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1;
  text-transform: uppercase;
}

.checkout-panel > p {
  color: var(--ink-soft);
  font-size: 14.5px;
}

.demo-callout {
  margin-bottom: 18px;
  padding: 14px 16px;
  border: 1px solid rgba(204, 61, 18, 0.3);
  border-radius: 16px;
  background: var(--accent-soft);
  color: var(--ink-soft);
  font-size: 13.5px;
  line-height: 1.55;
}

.demo-callout strong {
  display: block;
  margin-bottom: 2px;
  color: var(--ink);
  font-weight: 800;
}

.checkout-points {
  display: grid;
  gap: 9px;
  margin: 18px 0 0;
  list-style: none;
  color: var(--ink-soft);
  font-size: 14px;
}

.checkout-points li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
}

.checkout-points li::before {
  content: "✓";
  flex: 0 0 auto;
  color: var(--accent-dark);
  font-weight: 900;
}

.checkout-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 18px;
}

.checkout-item {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
}

.checkout-item img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--bg-2);
}

.checkout-item h3 {
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
}

.checkout-item p {
  margin-top: 2px;
  color: var(--muted);
  font-size: 12.5px;
}

.checkout-item-total {
  font-size: 14px;
  font-weight: 900;
  white-space: nowrap;
}

.checkout-error {
  margin-top: 14px;
  padding: 11px 14px;
  border: 1px solid rgba(204, 61, 18, 0.4);
  border-radius: 12px;
  background: #fff1eb;
  color: #8e2607;
  font-size: 13.5px;
  font-weight: 600;
}

/* ------------------------------ Order success ------------------------------- */

.success-shell {
  max-width: 760px;
  margin: 0 auto;
}

.success-card {
  padding: clamp(26px, 5vw, 46px);
  border: 2px solid var(--ink);
  border-radius: 26px;
  background: var(--surface);
  box-shadow: 10px 10px 0 var(--ink);
  text-align: center;
}

.success-check {
  display: grid;
  place-items: center;
  width: 78px;
  height: 78px;
  margin: 0 auto 18px;
  border: 2px solid var(--ink);
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  box-shadow: 4px 4px 0 var(--ink);
}

.success-card h1 {
  margin-bottom: 10px;
  font-size: clamp(2.1rem, 4.6vw, 3.4rem);
  font-weight: 900;
  letter-spacing: -0.05em;
  line-height: 0.95;
  text-transform: uppercase;
}

.success-card > p {
  max-width: 540px;
  margin-inline: auto;
  color: var(--ink-soft);
  font-size: 15px;
}

.success-number {
  display: inline-block;
  margin: 14px 0 4px;
  padding: 8px 16px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--bg);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.success-summary {
  margin: 22px 0;
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--bg);
  text-align: left;
}

.success-item {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  padding: 8px 0;
  border-bottom: 1px dashed var(--line);
  font-size: 14px;
}

.success-item span:first-child {
  color: var(--ink-soft);
}

.success-item span:last-child {
  font-weight: 800;
  white-space: nowrap;
}

.success-total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  padding-top: 12px;
  font-weight: 900;
}

.success-total span:last-child {
  font-size: 1.3rem;
  letter-spacing: -0.03em;
}

.success-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

/* --------------------------------- Footer ---------------------------------- */

.site-footer {
  margin-top: auto;
  background: var(--ink);
  color: #f4eee2;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 32px;
  padding: 52px 0 30px;
}

.footer-brand .brand-name {
  color: #fff;
}

.footer-brand .brand-name em {
  color: #ff8a63;
}

.footer-brand p {
  max-width: 360px;
  margin-top: 14px;
  color: rgba(244, 238, 226, 0.7);
  font-size: 14px;
  line-height: 1.6;
}

.footer-col h3 {
  margin: 2px 0 14px;
  color: rgba(244, 238, 226, 0.55);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 9px;
  list-style: none;
}

.footer-col a {
  color: #f4eee2;
  font-size: 14px;
  text-decoration: none;
}

.footer-col a:hover {
  color: #ff8a63;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.footer-demo-note {
  padding: 13px 16px;
  border: 1px solid rgba(244, 238, 226, 0.18);
  border-radius: 14px;
  background: rgba(244, 238, 226, 0.06);
  color: rgba(244, 238, 226, 0.82);
  font-size: 12.5px;
  line-height: 1.55;
  text-align: center;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  padding: 18px 0 26px;
  color: rgba(244, 238, 226, 0.58);
  font-size: 12.5px;
}

.footer-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 22px;
}

.footer-email {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  max-width: 100%;
  padding: 0 15px;
  border: 1.5px solid rgba(244, 238, 226, 0.26);
  border-radius: 999px;
  background: rgba(244, 238, 226, 0.06);
  color: #f4eee2;
  font-size: 12.5px;
  font-weight: 650;
  line-height: 1.2;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ease;
}

.footer-email svg {
  display: block;
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
}

.footer-email:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  transform: translateY(-2px);
}

.footer-email:focus-visible {
  outline: 3px solid #ff8a63;
  outline-offset: 3px;
}

.footer-socials {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-social-label {
  color: rgba(244, 238, 226, 0.55);
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.social-links {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1.5px solid rgba(244, 238, 226, 0.26);
  border-radius: 999px;
  background: rgba(244, 238, 226, 0.06);
  color: #f4eee2;
  line-height: 0;
  text-decoration: none;
  transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ease;
}

.social-link svg {
  display: block;
  width: 18px;
  height: 18px;
}

.social-link:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  transform: translateY(-2px);
}

.social-link:focus-visible {
  outline: 3px solid #ff8a63;
  outline-offset: 3px;
}

/* ---------------------------------- Toast ---------------------------------- */

.toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 120;
  max-width: calc(100% - 32px);
  padding: 12px 18px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  box-shadow: var(--shadow);
  font-size: 14px;
  font-weight: 650;
  text-align: center;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 16px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast.is-visible {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* ------------------------------- Responsive -------------------------------- */

@media (max-width: 1040px) {
  .header-search {
    display: none;
  }

  .nav-toggle {
    display: inline-flex;
  }

  .primary-nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 70;
    display: none;
    max-height: calc(100vh - 120px);
    overflow-y: auto;
    padding: 10px 10px 12px;
    border: 1px solid var(--line);
    border-radius: 0 0 18px 18px;
    background: var(--surface);
    box-shadow: 0 22px 36px rgba(23, 22, 19, 0.16);
  }

  .site-header.nav-open .primary-nav {
    display: block;
  }

  .primary-nav ul {
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
  }

  .primary-nav a {
    padding: 11px 14px;
    border-radius: 12px;
    font-size: 15px;
  }

  .header-actions {
    margin-left: auto;
  }
}

@media (max-width: 940px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-art {
    width: min(100%, 540px);
    min-height: 500px;
    margin: 8px auto 0;
  }

  .category-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .steps-grid {
    grid-template-columns: 1fr;
  }

  .step-number {
    margin-bottom: 16px;
  }

  .shop-layout {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .shop-sidebar {
    position: static;
  }

  .category-list {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .category-btn {
    width: auto;
  }

  .side-note {
    display: none;
  }

  .pdp {
    grid-template-columns: 1fr;
  }

  .pdp-media {
    position: static;
    max-width: 560px;
    margin-inline: auto;
  }

  .cart-layout {
    grid-template-columns: 1fr;
  }

  .summary-card {
    position: static;
  }

  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
}

@media (max-width: 720px) {
  .container {
    width: calc(100% - 32px);
  }

  .header-inner {
    min-height: 64px;
    gap: 10px;
  }

  .brand img {
    width: 36px;
    height: 36px;
  }

  .brand-name {
    font-size: 19px;
  }

  .hero-grid {
    padding: 38px 0 52px;
  }

  .hero h1 {
    font-size: clamp(2.9rem, 13vw, 4.6rem);
  }

  .hero-art {
    min-height: 430px;
  }

  .hero-sticker {
    width: 76px;
    height: 76px;
    font-size: 11px;
  }

  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .section-head .text-link {
    align-self: flex-start;
  }

  .category-body {
    padding: 14px;
  }

  .category-body h3 {
    font-size: 1.25rem;
  }

  .shop-toolbar {
    padding: 10px;
  }

  .search-field {
    flex-basis: 100%;
  }

  .sort-field {
    flex: 1 1 100%;
    justify-content: space-between;
  }

  .pdp-media {
    box-shadow: 6px 6px 0 var(--ink);
  }

  .footer-grid {
    gap: 24px;
    padding-top: 38px;
  }
}

@media (max-width: 560px) {
  .cart-link .cart-link-label {
    display: none;
  }

  .cart-link {
    padding: 10px;
  }

  .category-grid {
    grid-template-columns: 1fr;
  }

  .category-media {
    aspect-ratio: 16 / 10;
  }

  .cart-item {
    grid-template-columns: 76px minmax(0, 1fr);
    align-items: start;
  }

  .cart-item-total {
    grid-column: 1 / -1;
    padding-top: 10px;
    border-top: 1px dashed var(--line);
    text-align: right;
  }

  .footer-grid {
    grid-template-columns: 1fr;
  }

  .hero-actions .btn {
    flex: 1 1 100%;
  }

  .buy-row .btn {
    flex-basis: 100%;
  }

  .spec-row {
    grid-template-columns: 92px minmax(0, 1fr);
  }

  .success-card {
    box-shadow: 6px 6px 0 var(--ink);
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .ticker-track {
    animation: none;
  }
}
```


---

## `public/images/logo.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Sriram Hub">
  <rect width="64" height="64" rx="16" fill="#171613"/>
  <rect x="5" y="5" width="54" height="54" rx="12" fill="none" stroke="#cc3d12" stroke-width="2.5"/>
  <text x="31" y="45" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="35" font-weight="900" fill="#fffdf8">S</text>
  <circle cx="48" cy="17" r="5.5" fill="#cc3d12"/>
</svg>
```


---

## `public/images/products/classic-crew-tee.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Classic Crew Tee illustration">
<rect width="600" height="750" fill="#ecebe9"/>
  <circle cx="468" cy="168" r="150" fill="#d6d3cf" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f4c9b6" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#151518" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="180" ry="24" fill="#151518" opacity="0.13"/>
  <path d="M215 160 L145 200 L100 335 L165 365 L195 300 L195 590 L405 590 L405 300 L435 365 L500 335 L455 200 L385 160 Q300 240 215 160 Z" fill="#3b3b41" stroke="#151518" stroke-width="5" stroke-linejoin="round"/>
  <path d="M222 168 Q300 238 378 168" fill="none" stroke="#a9a9b4" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
  <path d="M100 335 L165 365" stroke="#a9a9b4" stroke-width="8" opacity="0.7"/>
  <path d="M500 335 L435 365" stroke="#a9a9b4" stroke-width="8" opacity="0.7"/>
  <path d="M300 264 L300 430" stroke="#a9a9b4" stroke-width="5" stroke-linecap="round" opacity="0.35"/>
  <circle cx="300" cy="320" r="9" fill="none" stroke="#a9a9b4" stroke-width="3.5" opacity="0.65"/>
  <path d="M195 570 L405 570" stroke="#151518" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.4"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#151518" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/classic-denim-jacket.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Classic Denim Jacket illustration">
<rect width="600" height="750" fill="#e6edf3"/>
  <circle cx="468" cy="168" r="150" fill="#c8d9e8" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f0c4ae" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#28496f" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="205" ry="24" fill="#28496f" opacity="0.13"/>
  <path d="M215 160 L140 195 L88 340 L155 375 L195 300 L195 600 L405 600 L405 300 L445 375 L512 340 L460 195 L385 160 L330 160 L300 220 L270 160 Z" fill="#557fae" stroke="#28496f" stroke-width="5" stroke-linejoin="round"/>
  <path d="M270 160 L300 220 L240 238 L210 160 Z" fill="#d4e3f2" stroke="#28496f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M330 160 L300 220 L360 238 L390 160 Z" fill="#d4e3f2" stroke="#28496f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M300 220 L300 600" stroke="#28496f" stroke-width="4" opacity="0.6"/>
  <path d="M195 576 L405 576" stroke="#28496f" stroke-width="3" stroke-dasharray="6 6" opacity="0.5"/>
  <g fill="#d4e3f2" fill-opacity="0.2" stroke="#28496f" stroke-width="3.5" stroke-linejoin="round">
    <path d="M224 300 L278 300 L270 358 L232 358 Z"/>
    <path d="M376 300 L322 300 L330 358 L368 358 Z"/>
  </g>
  <path d="M224 300 L278 300 M376 300 L322 300" stroke="#28496f" stroke-width="5" opacity="0.65"/>
  <circle cx="251" cy="318" r="5" fill="#d4e3f2" stroke="#28496f" stroke-width="2.5"/>
  <circle cx="349" cy="318" r="5" fill="#d4e3f2" stroke="#28496f" stroke-width="2.5"/>
  <circle cx="300" cy="260" r="6" fill="#d4e3f2" stroke="#28496f" stroke-width="2.5"/>
  <circle cx="300" cy="330" r="6" fill="#d4e3f2" stroke="#28496f" stroke-width="2.5"/>
  <circle cx="300" cy="400" r="6" fill="#d4e3f2" stroke="#28496f" stroke-width="2.5"/>
  <circle cx="300" cy="470" r="6" fill="#d4e3f2" stroke="#28496f" stroke-width="2.5"/>
  <circle cx="300" cy="540" r="6" fill="#d4e3f2" stroke="#28496f" stroke-width="2.5"/>
  <path d="M232 455 L232 530 M368 455 L368 530" stroke="#28496f" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#28496f" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/everyday-oxford-shirt.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Everyday Oxford Shirt illustration">
<rect width="600" height="750" fill="#e7f0f8"/>
  <circle cx="468" cy="168" r="150" fill="#c7dcf0" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f6cfb8" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#234a70" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="190" ry="24" fill="#234a70" opacity="0.13"/>
  <path d="M225 155 L150 190 L92 330 L158 362 L198 292 L198 600 L402 600 L402 292 L442 362 L508 330 L450 190 L375 155 L330 155 Q300 210 270 155 Z" fill="#7fb3e0" stroke="#234a70" stroke-width="5" stroke-linejoin="round"/>
  <path d="M270 155 L300 200 L245 228 L225 155 Z" fill="#f4f9ff" stroke="#234a70" stroke-width="4" stroke-linejoin="round"/>
  <path d="M330 155 L300 200 L355 228 L375 155 Z" fill="#f4f9ff" stroke="#234a70" stroke-width="4" stroke-linejoin="round"/>
  <path d="M300 200 L300 600" stroke="#234a70" stroke-width="3" opacity="0.5"/>
  <rect x="344" y="322" width="42" height="52" rx="5" fill="none" stroke="#234a70" stroke-width="3" opacity="0.55"/>
  <path d="M344 332 L386 332" stroke="#234a70" stroke-width="2.5" opacity="0.45"/>
  <path d="M92 330 L158 362" stroke="#f4f9ff" stroke-width="8" opacity="0.75"/>
  <path d="M508 330 L442 362" stroke="#f4f9ff" stroke-width="8" opacity="0.75"/>
  <path d="M198 578 L402 578" stroke="#234a70" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.4"/>
  <circle cx="300" cy="260" r="6.5" fill="#f4f9ff" stroke="#234a70" stroke-width="2.5"/>
  <circle cx="300" cy="325" r="6.5" fill="#f4f9ff" stroke="#234a70" stroke-width="2.5"/>
  <circle cx="300" cy="390" r="6.5" fill="#f4f9ff" stroke="#234a70" stroke-width="2.5"/>
  <circle cx="300" cy="455" r="6.5" fill="#f4f9ff" stroke="#234a70" stroke-width="2.5"/>
  <circle cx="300" cy="520" r="6.5" fill="#f4f9ff" stroke="#234a70" stroke-width="2.5"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#234a70" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/everyday-windbreaker.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Everyday Windbreaker illustration">
<rect width="600" height="750" fill="#e9e9ea"/>
  <circle cx="468" cy="168" r="150" fill="#d1d1d5" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#efc2ae" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#0d0d10" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="205" ry="24" fill="#0d0d10" opacity="0.13"/>
  <path d="M215 160 L140 195 L88 340 L155 375 L195 300 L195 600 L405 600 L405 300 L445 375 L512 340 L460 195 L385 160 L330 160 L300 220 L270 160 Z" fill="#2d2d33" stroke="#0d0d10" stroke-width="5" stroke-linejoin="round"/>
  <path d="M238 158 Q300 78 362 158 Q330 184 300 186 Q270 184 238 158 Z" fill="#8b8b98" stroke="#0d0d10" stroke-width="5" stroke-linejoin="round"/>
  <path d="M256 146 Q300 120 344 146" fill="none" stroke="#0d0d10" stroke-width="3" opacity="0.45"/>
  <path d="M270 160 Q300 202 330 160" fill="#2d2d33" stroke="#0d0d10" stroke-width="4"/>
  <path d="M300 172 L300 600" stroke="#0d0d10" stroke-width="5" opacity="0.7"/>
  <path d="M300 186 L300 590" stroke="#8b8b98" stroke-width="2.5" stroke-dasharray="4 5" opacity="0.85"/>
  <path d="M210 560 L390 560" stroke="#8b8b98" stroke-width="4" opacity="0.55"/>
  <path d="M244 156 L252 226 M356 156 L348 226" stroke="#8b8b98" stroke-width="4" stroke-linecap="round"/>
  <circle cx="252" cy="230" r="5" fill="#8b8b98"/><circle cx="348" cy="230" r="5" fill="#8b8b98"/>
  <path d="M236 450 L274 494 M364 450 L326 494" stroke="#0d0d10" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#0d0d10" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/lightweight-bomber-jacket.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Lightweight Bomber Jacket illustration">
<rect width="600" height="750" fill="#e9ece2"/>
  <circle cx="468" cy="168" r="150" fill="#cfd6bd" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f1c5ad" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#364122" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="205" ry="24" fill="#364122" opacity="0.13"/>
  <path d="M215 160 L140 195 L88 340 L155 375 L195 300 L195 600 L405 600 L405 300 L445 375 L512 340 L460 195 L385 160 L330 160 L300 220 L270 160 Z" fill="#6f7d4e" stroke="#364122" stroke-width="5" stroke-linejoin="round"/>
  <path d="M262 162 Q300 196 338 162 L352 146 Q300 172 248 146 Z" fill="#364122" stroke="#364122" stroke-width="4" stroke-linejoin="round"/>
  <rect x="195" y="576" width="210" height="32" rx="7" fill="#d9e0c4" stroke="#364122" stroke-width="4"/>
  <path d="M206 586 L206 600 M224 586 L224 600 M242 586 L242 600 M260 586 L260 600 M278 586 L278 600 M322 586 L322 600 M340 586 L340 600 M358 586 L358 600 M376 586 L376 600 M394 586 L394 600" stroke="#364122" stroke-width="3" opacity="0.55"/>
  <path d="M232 452 L266 490 M368 452 L334 490" stroke="#364122" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
  <path d="M88 340 L155 375 M512 340 L445 375" stroke="#d9e0c4" stroke-width="9" opacity="0.75"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#364122" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/linen-weekend-shirt.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Linen Weekend Shirt illustration">
<rect width="600" height="750" fill="#f6ead8"/>
  <circle cx="468" cy="168" r="150" fill="#ecd5b5" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f8c9a8" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#7a5a33" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="190" ry="24" fill="#7a5a33" opacity="0.13"/>
  <path d="M225 155 L150 190 L92 330 L158 362 L198 292 L198 600 L402 600 L402 292 L442 362 L508 330 L450 190 L375 155 L330 155 Q300 210 270 155 Z" fill="#d6b484" stroke="#7a5a33" stroke-width="5" stroke-linejoin="round"/>
  <path d="M270 155 L300 200 L245 228 L225 155 Z" fill="#fff7ea" stroke="#7a5a33" stroke-width="4" stroke-linejoin="round"/>
  <path d="M330 155 L300 200 L355 228 L375 155 Z" fill="#fff7ea" stroke="#7a5a33" stroke-width="4" stroke-linejoin="round"/>
  <path d="M300 200 L300 600" stroke="#7a5a33" stroke-width="3" opacity="0.5"/>
  <rect x="344" y="322" width="42" height="52" rx="5" fill="none" stroke="#7a5a33" stroke-width="3" opacity="0.55"/>
  <path d="M344 332 L386 332" stroke="#7a5a33" stroke-width="2.5" opacity="0.45"/>
  <path d="M92 330 L158 362" stroke="#fff7ea" stroke-width="8" opacity="0.75"/>
  <path d="M508 330 L442 362" stroke="#fff7ea" stroke-width="8" opacity="0.75"/>
  <path d="M198 578 L402 578" stroke="#7a5a33" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.4"/>
  
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#7a5a33" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/midnight-formal-shirt.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Midnight Formal Shirt illustration">
<rect width="600" height="750" fill="#e7e9f3"/>
  <circle cx="468" cy="168" r="150" fill="#c9cde4" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#e9b8a8" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#12162f" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="190" ry="24" fill="#12162f" opacity="0.13"/>
  <path d="M225 155 L150 190 L92 330 L158 362 L198 292 L198 600 L402 600 L402 292 L442 362 L508 330 L450 190 L375 155 L330 155 Q300 210 270 155 Z" fill="#2f355f" stroke="#12162f" stroke-width="5" stroke-linejoin="round"/>
  <path d="M270 155 L300 200 L245 228 L225 155 Z" fill="#cdd5f4" stroke="#12162f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M330 155 L300 200 L355 228 L375 155 Z" fill="#cdd5f4" stroke="#12162f" stroke-width="4" stroke-linejoin="round"/>
  <path d="M300 200 L300 600" stroke="#12162f" stroke-width="3" opacity="0.5"/>
  <rect x="344" y="322" width="42" height="52" rx="5" fill="none" stroke="#12162f" stroke-width="3" opacity="0.55"/>
  <path d="M344 332 L386 332" stroke="#12162f" stroke-width="2.5" opacity="0.45"/>
  <path d="M92 330 L158 362" stroke="#cdd5f4" stroke-width="8" opacity="0.75"/>
  <path d="M508 330 L442 362" stroke="#cdd5f4" stroke-width="8" opacity="0.75"/>
  <path d="M198 578 L402 578" stroke="#12162f" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.4"/>
  <circle cx="300" cy="260" r="6.5" fill="#cdd5f4" stroke="#12162f" stroke-width="2.5"/>
  <circle cx="300" cy="325" r="6.5" fill="#cdd5f4" stroke="#12162f" stroke-width="2.5"/>
  <circle cx="300" cy="390" r="6.5" fill="#cdd5f4" stroke="#12162f" stroke-width="2.5"/>
  <circle cx="300" cy="455" r="6.5" fill="#cdd5f4" stroke="#12162f" stroke-width="2.5"/>
  <circle cx="300" cy="520" r="6.5" fill="#cdd5f4" stroke="#12162f" stroke-width="2.5"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#12162f" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/oversized-print-tee.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Oversized Print Tee illustration">
<rect width="600" height="750" fill="#e5eee2"/>
  <circle cx="468" cy="168" r="150" fill="#c5d9c1" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f3c4ae" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#3c5b39" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="180" ry="24" fill="#3c5b39" opacity="0.13"/>
  <path d="M215 160 L145 200 L100 335 L165 365 L195 300 L195 590 L405 590 L405 300 L435 365 L500 335 L455 200 L385 160 Q300 240 215 160 Z" fill="#8dab88" stroke="#3c5b39" stroke-width="5" stroke-linejoin="round"/>
  <path d="M222 168 Q300 238 378 168" fill="none" stroke="#eef6ea" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
  <path d="M100 335 L165 365" stroke="#eef6ea" stroke-width="8" opacity="0.7"/>
  <path d="M500 335 L435 365" stroke="#eef6ea" stroke-width="8" opacity="0.7"/>
  <g transform="translate(300 372)">
    <circle r="52" fill="none" stroke="#eef6ea" stroke-width="7" opacity="0.9"/>
    <rect x="-22" y="-22" width="44" height="44" rx="7" fill="#f3c4ae" stroke="#3c5b39" stroke-width="3" transform="rotate(45)"/>
    <circle r="10" fill="#eef6ea"/>
  </g>
  <path d="M225 330 L225 470" stroke="#eef6ea" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
  <path d="M375 330 L375 470" stroke="#eef6ea" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
  <path d="M195 570 L405 570" stroke="#3c5b39" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.4"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#3c5b39" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/relaxed-cargo-denim.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Relaxed Cargo Denim illustration">
<rect width="600" height="750" fill="#e9edf0"/>
  <circle cx="468" cy="168" r="150" fill="#ccd9e4" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f0c7b3" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#2f4f72" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="200" ry="24" fill="#2f4f72" opacity="0.13"/>
  <rect x="205" y="153" width="190" height="46" rx="8" fill="#d2e1f0" stroke="#2f4f72" stroke-width="5"/>
  <rect x="228" y="153" width="16" height="46" fill="#6f8fb3" stroke="#2f4f72" stroke-width="3"/>
  <rect x="356" y="153" width="16" height="46" fill="#6f8fb3" stroke="#2f4f72" stroke-width="3"/>
  <circle cx="300" cy="176" r="8" fill="#6f8fb3" stroke="#2f4f72" stroke-width="3"/>
  <path d="M200 199 L400 199 L418 604 L324 604 L300 368 L276 604 L182 604 Z" fill="#6f8fb3" stroke="#2f4f72" stroke-width="5" stroke-linejoin="round"/>
  <path d="M300 201 L300 348" stroke="#2f4f72" stroke-width="4" opacity="0.65"/>
  <path d="M300 214 Q322 230 318 250" fill="none" stroke="#d2e1f0" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
  <path d="M205 232 Q242 244 238 288" fill="none" stroke="#d2e1f0" stroke-width="3.5" stroke-dasharray="6 5" opacity="0.85"/>
  <path d="M395 232 Q358 244 362 288" fill="none" stroke="#d2e1f0" stroke-width="3.5" stroke-dasharray="6 5" opacity="0.85"/>
  <path d="M214 232 L200 584" stroke="#d2e1f0" stroke-width="3" stroke-dasharray="7 6" opacity="0.85"/>
  <path d="M386 232 L400 584" stroke="#d2e1f0" stroke-width="3" stroke-dasharray="7 6" opacity="0.85"/>
  <g fill="#d2e1f0" fill-opacity="0.22" stroke="#2f4f72" stroke-width="3.5" stroke-linejoin="round">
    <rect x="191" y="392" width="62" height="78" rx="8"/>
    <rect x="347" y="392" width="62" height="78" rx="8"/>
    <path d="M191 412 L253 412 M347 412 L409 412" stroke-width="4"/>
  </g>
  <path d="M214 588 L286 588 M314 588 L388 588" stroke="#2f4f72" stroke-width="3" stroke-dasharray="5 5" opacity="0.45"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#2f4f72" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/slim-tapered-black-jeans.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Slim Tapered Black Jeans illustration">
<rect width="600" height="750" fill="#ece9e3"/>
  <circle cx="468" cy="168" r="150" fill="#d6d0c7" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#efc3b0" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#0b0b0e" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="200" ry="24" fill="#0b0b0e" opacity="0.13"/>
  <rect x="205" y="153" width="190" height="46" rx="8" fill="#8a8a97" stroke="#0b0b0e" stroke-width="5"/>
  <rect x="228" y="153" width="16" height="46" fill="#28282e" stroke="#0b0b0e" stroke-width="3"/>
  <rect x="356" y="153" width="16" height="46" fill="#28282e" stroke="#0b0b0e" stroke-width="3"/>
  <circle cx="300" cy="176" r="8" fill="#28282e" stroke="#0b0b0e" stroke-width="3"/>
  <path d="M207 199 L393 199 L378 600 L316 600 L300 360 L284 600 L222 600 Z" fill="#28282e" stroke="#0b0b0e" stroke-width="5" stroke-linejoin="round"/>
  <path d="M300 201 L300 348" stroke="#0b0b0e" stroke-width="4" opacity="0.65"/>
  <path d="M300 214 Q322 230 318 250" fill="none" stroke="#8a8a97" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
  <path d="M205 232 Q242 244 238 288" fill="none" stroke="#8a8a97" stroke-width="3.5" stroke-dasharray="6 5" opacity="0.85"/>
  <path d="M395 232 Q358 244 362 288" fill="none" stroke="#8a8a97" stroke-width="3.5" stroke-dasharray="6 5" opacity="0.85"/>
  <path d="M222 225 L234 580" stroke="#8a8a97" stroke-width="3" stroke-dasharray="7 6" opacity="0.85"/>
  <path d="M378 225 L366 580" stroke="#8a8a97" stroke-width="3" stroke-dasharray="7 6" opacity="0.85"/>
  
  <path d="M214 588 L286 588 M314 588 L388 588" stroke="#0b0b0e" stroke-width="3" stroke-dasharray="5 5" opacity="0.45"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#0b0b0e" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/straight-fit-indigo-jeans.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Straight-Fit Indigo Jeans illustration">
<rect width="600" height="750" fill="#e6eaf0"/>
  <circle cx="468" cy="168" r="150" fill="#c9d5e4" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#efc5b2" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#1b3153" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="200" ry="24" fill="#1b3153" opacity="0.13"/>
  <rect x="205" y="153" width="190" height="46" rx="8" fill="#b7cce5" stroke="#1b3153" stroke-width="5"/>
  <rect x="228" y="153" width="16" height="46" fill="#3f5f8f" stroke="#1b3153" stroke-width="3"/>
  <rect x="356" y="153" width="16" height="46" fill="#3f5f8f" stroke="#1b3153" stroke-width="3"/>
  <circle cx="300" cy="176" r="8" fill="#3f5f8f" stroke="#1b3153" stroke-width="3"/>
  <path d="M205 199 L395 199 L404 600 L318 600 L300 350 L282 600 L196 600 Z" fill="#3f5f8f" stroke="#1b3153" stroke-width="5" stroke-linejoin="round"/>
  <path d="M300 201 L300 348" stroke="#1b3153" stroke-width="4" opacity="0.65"/>
  <path d="M300 214 Q322 230 318 250" fill="none" stroke="#b7cce5" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
  <path d="M205 232 Q242 244 238 288" fill="none" stroke="#b7cce5" stroke-width="3.5" stroke-dasharray="6 5" opacity="0.85"/>
  <path d="M395 232 Q358 244 362 288" fill="none" stroke="#b7cce5" stroke-width="3.5" stroke-dasharray="6 5" opacity="0.85"/>
  <path d="M218 222 L214 580" stroke="#b7cce5" stroke-width="3" stroke-dasharray="7 6" opacity="0.85"/>
  <path d="M382 222 L386 580" stroke="#b7cce5" stroke-width="3" stroke-dasharray="7 6" opacity="0.85"/>
  
  <path d="M214 588 L286 588 M314 588 L388 588" stroke="#1b3153" stroke-width="3" stroke-dasharray="5 5" opacity="0.45"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#1b3153" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```


---

## `public/images/products/striped-pocket-tee.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" role="img" aria-label="Striped Pocket Tee illustration">
<rect width="600" height="750" fill="#f4eee3"/>
  <circle cx="468" cy="168" r="150" fill="#e7dac6" opacity="0.72"/>
  <circle cx="104" cy="612" r="118" fill="#f5c3ad" opacity="0.5"/>
  <path d="M0 690 L600 610 L600 750 L0 750 Z" fill="#5b5142" opacity="0.06"/>
  <ellipse cx="300" cy="622" rx="180" ry="24" fill="#5b5142" opacity="0.13"/>
  <path d="M215 160 L145 200 L100 335 L165 365 L195 300 L195 590 L405 590 L405 300 L435 365 L500 335 L455 200 L385 160 Q300 240 215 160 Z" fill="#f7f1e5" stroke="#5b5142" stroke-width="5" stroke-linejoin="round"/>
  <path d="M222 168 Q300 238 378 168" fill="none" stroke="#4f7fa8" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
  <path d="M100 335 L165 365" stroke="#4f7fa8" stroke-width="8" opacity="0.7"/>
  <path d="M500 335 L435 365" stroke="#4f7fa8" stroke-width="8" opacity="0.7"/>
  <clipPath id="teeClip"><path d="M215 160 L145 200 L100 335 L165 365 L195 300 L195 590 L405 590 L405 300 L435 365 L500 335 L455 200 L385 160 Q300 240 215 160 Z"/></clipPath>
  <g clip-path="url(#teeClip)">
    <rect x="80" y="196" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="230" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="264" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="298" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="332" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="366" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="400" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="434" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="468" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="502" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="536" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
    <rect x="80" y="570" width="440" height="14" fill="#4f7fa8" opacity="0.85"/>
  </g>
  <rect x="334" y="296" width="46" height="54" rx="5" fill="#f7f1e5" stroke="#5b5142" stroke-width="3.5"/>
  <path d="M334 308 L380 308" stroke="#5b5142" stroke-width="2.5" opacity="0.55"/>
  <path d="M195 570 L405 570" stroke="#5b5142" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.4"/>
  <text x="300" y="714" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.2" fill="#5b5142" opacity="0.62">SRIRAM HUB · DEMO</text>
</svg>
```

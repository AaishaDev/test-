ARG NODE_VERSION=20.13.1
# Development
FROM node:${NODE_VERSION}-alpine as dev

WORKDIR /server

COPY package.json /server/package.json
COPY package-lock.json /server/package-lock.json
RUN npm install

COPY . /server

# Build
FROM node:${NODE_VERSION}-alpine as build

RUN apk update && apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev vips-dev git > /dev/null 2>&1
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /server
COPY package.json /server/package.json
COPY package-lock.json /server/package-lock.json

RUN npm install -g node-gyp
RUN npm config set fetch-retry-maxtimeout 600000 -g && npm install --only=production

ENV PATH /server/node_modules/.bin:$PATH
WORKDIR /server/app

COPY . /server/app

RUN npm run build

# Creating final production image
FROM node:${NODE_VERSION}-alpine as production

RUN apk add --no-cache vips-dev
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /server
COPY --from=build /server/node_modules /server/node_modules
WORKDIR /server/app
COPY --from=build /server/app /server/app

ENV PATH /server/node_modules/.bin:$PATH
RUN chown -R node:node /server/app
USER node
EXPOSE 1337
CMD ["npm", "run", "start"]

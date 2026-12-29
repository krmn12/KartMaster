# KartMaster: oyun + düello sunucusu. Kalıcı veri için /veri klasörüne disk bağlanır.
FROM node:22-alpine
WORKDIR /km
COPY index.html kurtarma.html ./
COPY js js
COPY css css
COPY assets assets
COPY sunucu sunucu
ENV PORT=8080 KM_VERI=/veri KM_VEKIL=1
RUN mkdir -p /veri && chown node /veri
USER node
EXPOSE 8080
CMD ["node","sunucu/sunucu.js"]

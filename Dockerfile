FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=10000 GDAL_CACHEMAX=32 OPENBLAS_NUM_THREADS=1 MALLOC_ARENA_MAX=2
WORKDIR /app
COPY requirements.txt ./
RUN apt-get update && apt-get install -y --no-install-recommends libexpat1 && rm -rf /var/lib/apt/lists/*
RUN pip install --disable-pip-version-check --no-cache-dir --only-binary=:all: -r requirements.txt && pip check && useradd --uid 10001 --create-home darb
COPY habitat_search.py server.py terrain.py geo.py guide.py ./
COPY static ./static
COPY licenses ./licenses
COPY data ./data
USER darb
EXPOSE 10000
CMD ["python","server.py"]


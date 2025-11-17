#run docker with nginx (proxy pass)
docker compose --env-file .env -f docker-compose.prod.yml up -d --build
#run docker without nginx 
docker compose up -d






rm -rf devops-scripts/.git
git rm --cached -r devops-scripts
git add devops-scripts
git commit -m "Fix: add devops-scripts as normal folder"
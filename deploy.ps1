npm run build
cd dist
git init
git checkout -b gh-pages
git add .
git commit -m "Deploy"
git push --force "https://github.com/vadimmikhalchuk2008-gif/cvk-assistant.git" gh-pages

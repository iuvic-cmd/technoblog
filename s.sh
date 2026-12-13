set -e
unzip -o techblog.zip
rm techblog/README.md techblog/LICENSE
cp -a techblog/. .
rm -rf techblog techblog.zip s.sh
R=${GITHUB_REPOSITORY#*/}
grep -rl --exclude-dir=.git YOUR_ . | xargs sed -i "s/YOUR_GITHUB_USERNAME/iuvic-cmd/g; s/YOUR_NAME/iuvic-cmd/g"
grep -rl --exclude-dir=.git techblog . | xargs sed -i "s#iuvic-cmd/techblog#iuvic-cmd/$R#g; s#github.io/techblog#github.io/$R#g; s#'/techblog'#'/$R'#g; s#REPO = 'techblog'#REPO = '$R'#; s#(/techblog/#(/$R/#g"
npm install
npm run build
git add -A
git commit -m "Add TechBlog"
git push
echo DONE

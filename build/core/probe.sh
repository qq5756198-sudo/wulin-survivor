# 用法：probe.sh 名字列表文件（每行“名字 最终文件”）
cd /home/user/wulin-survivor && git stash -q && git stash apply -q
while read n f; do (cd build/core && python3 replfold.py $n $f --probe >/dev/null) || echo "FAIL $n"; done < $1
python3 build/build3.py | tail -1; cp wulin.html tests/g.html; git checkout -q -- build part_render3.js wulin_v2.html part_head3.html wulin.html; git stash pop -q
cd tests && export NODE_PATH=$(npm root -g)
for t in framecmp sbcmp uicmp evcmp drawcmp killcmp gaincmp runcmp; do node pr_$t.js g.html /tmp/rf/pr.json 2>&1 | grep DEADCALL | sort | uniq -c; done
RP_K=0.2 timeout 600 node pr_replay.js g.html /tmp/rf/prr.json 1 2>&1 | grep DEADCALL | sort | uniq -c
echo probe-done

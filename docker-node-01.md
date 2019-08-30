### docker node

- docker getting start

    名称 | 命令 | exp | 说明
    :-|:-:|:-:|:-
    拉取镜像 | docker pull 镜像名称 | `docker pull nginx` | 无
    运行一个docker应用 | docker run -p 本机端口:容器端口 容器名称 | `docker run -p 8801:80` myapp | 可以映射多个端口  docker run -p 8080:80 -p 8081:81 -p 8082:82 myapp
    启动容器，并后台运行 | docker run -d 容器名称 |`docker rum -p  8088:80 -d myapp` |  参数 -d 后台运行
    查看正在运行的docker | docker ps [参数可选] | `docker ps -a` | 无
    进入容器 | docker exec -it 容器名称/id/tar sh | `docker exec -it myapp sh`
